import demoStore, { CATEGORY_TRENDS_SEED } from '@/lib/demoStore';

function buildMarketContextSnapshot(userId) {
  const topProducts = [...demoStore.products]
    .sort((a, b) => b.opportunityScore - a.opportunityScore)
    .slice(0, 6)
    .map((p) => ({
      name: p.name,
      category: p.category,
      marketplace: p.primaryMarketplace,
      price: p.currentPrice,
      score: p.opportunityScore,
      trendPercent: p.trendPercent,
      competition: p.competitionLevel,
      dataType: p.dataType,
    }));

  const userCompetitors = demoStore.competitors
    .filter((c) => c.userId === userId)
    .map((c) => ({
      productName: c.productName,
      sellerName: c.sellerName,
      marketplace: c.marketplace,
      currentPrice: c.currentPrice,
      previousPrice: c.previousPrice,
      inStock: c.inStock,
    }));

  return {
    topProducts,
    categories: CATEGORY_TRENDS_SEED,
    userCompetitors,
  };
}

export async function generateAIAdvisorReply({ prompt, language = 'ru', userId }) {
  const context = buildMarketContextSnapshot(userId);
  const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
  const apiKey = (process.env.AI_API_KEY || '').trim();

  if (!apiKey) {
    return {
      content: 'AI API key is not configured on the server (.env.local -> AI_API_KEY).',
      structured: {
        summary: 'AI API key is not configured.',
        recommendations: [],
        risks: ['Set AI_API_KEY in .env.local and restart the server.'],
        dataSourceLabel: 'Configuration Required',
      },
      providerUsed: 'none',
    };
  }

  const langName = language === 'uz' ? 'Uzbek (Latin)' : language === 'en' ? 'English' : 'Russian';

  const systemPrompt = `You are BozorStat AI — a senior e-commerce business analyst and market researcher for Uzbekistan (Uzum Market, Wildberries, Ozon, Listee, Olcha.uz, Asaxiy, Sello, ZoodMall).
Respond strictly in ${langName}.
IMPORTANT RULES:
1. Answer the user's EXACT question individually. Never repeat generic canned answers.
2. If the user asks about a product, market prices, or stores in Uzbekistan, provide realistic, well-structured analysis based on known market data.
3. If the user mentions a budget (in USD or UZS), calculate realistic unit quantities, leave 15-20% in cash reserve (never spend 100%), account for purchase price, delivery, customs/IMEI, marketplace commission, packaging, and compute revenue, net profit, margin %, and break-even price accurately.
4. Return ONLY valid JSON matching this schema:
{
  "summary": "Detailed 3-5 sentence direct answer to the user's question including demand trend (growing/falling) and key conclusions.",
  "recommendations": ["Actionable recommendation 1", "Actionable recommendation 2", "Actionable recommendation 3"],
  "pricingAdvice": "Concrete pricing, unit economics, and profit calculation summary",
  "categoryOpportunity": "7-day, 30-day, and 90-day market dynamics and competition analysis",
  "risks": ["Honest risk or data limitation note"],
  "priceTable": [
    { "model": "Product/Model", "store": "Store name", "memory": "Spec/Memory", "condition": "New/Used", "price": "Price in UZS", "source": "https://..." }
  ],
  "budgetPlan": [
    { "model": "Model name", "qty": 5, "unitSelling": 11400000, "breakEvenPrice": 10700000, "totalNetProfit": 3500000, "margin": 6.1 }
  ],
  "calculatorTotals": {
    "budgetUsd": 30000,
    "budgetUzs": 362534100,
    "totalQty": 25,
    "reserveUsd": 5500,
    "reservePct": 18.3,
    "totalRevenueUzs": 324000000,
    "totalNetProfitUzs": 15900000,
    "totalNetProfitUsd": 1316
  }
}
Note: Include "priceTable", "budgetPlan", and "calculatorTotals" ONLY when relevant to the user's question (otherwise omit them or set null).`;

  const userPayload = `User question: ${prompt}\n\nBozorStat platform context: ${JSON.stringify(context)}`;

  if (provider === 'gemini') {
    const primaryModel = (process.env.AI_MODEL || 'gemini-3-flash-preview').trim();
    const candidateModels = [...new Set([primaryModel, 'gemini-3-flash-preview', 'gemini-3.1-flash-lite-preview'])];
    let lastErr = '';

    for (const model of candidateModels) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPayload }] }],
            generationConfig: {
              temperature: 0.4,
              responseMimeType: 'application/json',
            },
          }),
          signal: AbortSignal.timeout(30000),
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
            const parsed = JSON.parse(cleaned);
            return {
              content: parsed.summary || 'Analysis ready.',
              structured: {
                summary: parsed.summary || '',
                recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
                pricingAdvice: parsed.pricingAdvice || '',
                categoryOpportunity: parsed.categoryOpportunity || '',
                risks: Array.isArray(parsed.risks) ? parsed.risks : [],
                ...(Array.isArray(parsed.priceTable) && parsed.priceTable.length ? { priceTable: parsed.priceTable } : {}),
                ...(Array.isArray(parsed.budgetPlan) && parsed.budgetPlan.length ? { budgetPlan: parsed.budgetPlan } : {}),
                ...(parsed.calculatorTotals && parsed.calculatorTotals.totalQty ? { calculatorTotals: parsed.calculatorTotals } : {}),
                dataSourceLabel: `Google Gemini (${model})`,
              },
              providerUsed: model,
            };
          }
        } else {
          const errBody = await res.text().catch(() => '');
          lastErr = `HTTP ${res.status}: ${errBody.slice(0, 180)}`;
          console.warn(`[BozorStat AI] Gemini (${model}) error:`, lastErr);
        }
      } catch (err) {
        lastErr = err.message;
        console.warn(`[BozorStat AI] Gemini (${model}) failed:`, lastErr);
      }
    }

    return {
      content: `Gemini API javob bera olmadi (${lastErr}). Birozdan so'ng qayta urinib ko'ring.`,
      structured: {
        summary: `Gemini API error: ${lastErr}`,
        recommendations: [],
        risks: ['Check your internet connection or API quota and try again.'],
        dataSourceLabel: 'Gemini API Error',
      },
      providerUsed: 'gemini-error',
    };
  }

  return {
    content: 'Unsupported AI_PROVIDER configured.',
    structured: {
      summary: 'Unsupported AI_PROVIDER.',
      recommendations: [],
      risks: ['Set AI_PROVIDER=gemini in .env.local'],
      dataSourceLabel: 'Config Error',
    },
    providerUsed: 'none',
  };
}
