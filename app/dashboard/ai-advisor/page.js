'use client';

import { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, Plus, MessageSquare, Lightbulb, AlertTriangle, Tag, TrendingUp, ExternalLink, Calculator } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { formatUZS } from '@/lib/scoring';

export default function AIAdvisorPage() {
  const { language, t } = useLanguage();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    fetch('/api/ai/advisor')
      .then((r) => r.json())
      .then((d) => {
        const list = d.conversations || [];
        setConversations(list);
        if (list.length > 0) setActiveConv(list[0]);
      });
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length, sending]);

  const sendMessage = async (promptText) => {
    const text = (promptText ?? input).trim();
    if (!text || sending) return;
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          language,
          conversationId: activeConv?.id || null,
        }),
      });
      const data = await res.json();
      if (res.ok && data.conversation) {
        setActiveConv(data.conversation);
        setConversations((prev) => {
          const exists = prev.some((c) => c.id === data.conversation.id);
          if (exists) return prev.map((c) => (c.id === data.conversation.id ? data.conversation : c));
          return [data.conversation, ...prev];
        });
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#101C45]">{t.ai.title}</h1>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">{t.ai.subtitle}</p>
        </div>
        <button
          onClick={() => setActiveConv(null)}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#101C45] hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> {t.ai.newChat}
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 min-h-[600px]">
        {/* History Sidebar */}
        <div className="lg:col-span-3 rounded-2xl bg-white border border-slate-200/80 p-3 space-y-2 h-fit lg:h-[620px] overflow-y-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 py-1">{t.ai.chatHistory}</p>
          {conversations.length === 0 ? (
            <p className="text-xs text-slate-400 px-2 py-4">{t.ai.noChats}</p>
          ) : (
            conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConv(c)}
                className={`w-full text-left p-3 rounded-xl text-xs transition flex items-start gap-2 cursor-pointer ${
                  activeConv?.id === c.id
                    ? 'bg-purple-50 text-[#101C45] border border-purple-200 font-semibold'
                    : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <MessageSquare className="w-4 h-4 text-[#8538C8] shrink-0 mt-0.5" />
                <span className="line-clamp-2">{c.title}</span>
              </button>
            ))
          )}
        </div>

        {/* Main Chat Area */}
        <div className="lg:col-span-9 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col h-[620px]">
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {!activeConv && (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto space-y-5">
                <div className="w-14 h-14 rounded-2xl bozor-gradient text-white flex items-center justify-center shadow-lg shadow-[#8538C8]/25">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#101C45]">{t.ai.welcomeTitle}</h2>
                  <p className="text-sm text-slate-500 mt-1">{t.ai.welcomeDesc}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5 w-full">
                  {t.ai.suggestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-left p-3.5 rounded-xl bg-[#F6F7FB] hover:bg-purple-50 border border-slate-200/70 hover:border-purple-200 text-xs font-medium text-[#17213B] transition cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeConv?.messages?.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'user' ? (
                  <div className="bozor-gradient text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-xl text-sm shadow-sm">
                    {m.content}
                  </div>
                ) : (
                  <div className="bg-[#F6F7FB] border border-slate-200/80 rounded-2xl rounded-tl-sm p-5 max-w-3xl w-full space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8538C8]">
                        <Sparkles className="w-4 h-4" /> BozorStat AI Advisor
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-500">
                        {m.structured?.dataSourceLabel || 'BozorStat'}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-[#101C45] leading-relaxed">{m.content}</p>

                    {m.structured && (
                      <div className="grid sm:grid-cols-2 gap-3 pt-1">
                        {m.structured.recommendations?.length > 0 && (
                          <div className="bg-white rounded-xl p-3.5 border border-slate-100 sm:col-span-2">
                            <p className="text-xs font-bold text-[#101C45] flex items-center gap-1.5 mb-2">
                              <Lightbulb className="w-3.5 h-3.5 text-[#8538C8]" /> {t.ai.recommendations}
                            </p>
                            <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                              {m.structured.recommendations.map((rec, i) => (
                                <li key={i}>{rec}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {m.structured.pricingAdvice && (
                          <div className="bg-white rounded-xl p-3.5 border border-slate-100">
                            <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 mb-1">
                              <Tag className="w-3.5 h-3.5" /> {t.ai.pricingAdvice}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">{m.structured.pricingAdvice}</p>
                          </div>
                        )}

                        {m.structured.categoryOpportunity && (
                          <div className="bg-white rounded-xl p-3.5 border border-slate-100">
                            <p className="text-xs font-bold text-[#8538C8] flex items-center gap-1.5 mb-1">
                              <TrendingUp className="w-3.5 h-3.5" /> {t.ai.categoryOpp}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">{m.structured.categoryOpportunity}</p>
                          </div>
                        )}

                        {m.structured.priceTable?.length > 0 && (
                          <div className="bg-white rounded-xl p-3.5 border border-slate-100 sm:col-span-2 overflow-x-auto">
                            <p className="text-xs font-bold text-[#101C45] mb-2">Narxlar taqqoslash (O&apos;zbekiston do&apos;konlari)</p>
                            <table className="w-full text-left text-[11px]">
                              <thead className="bg-[#F6F7FB] text-slate-500">
                                <tr>
                                  <th className="p-2">Model</th>
                                  <th className="p-2">Do&apos;kon</th>
                                  <th className="p-2">Xotira</th>
                                  <th className="p-2">Holati</th>
                                  <th className="p-2">Narxi</th>
                                  <th className="p-2">Manba</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {m.structured.priceTable.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    <td className="p-2 font-bold text-[#101C45]">{row.model}</td>
                                    <td className="p-2">{row.store}</td>
                                    <td className="p-2">{row.memory}</td>
                                    <td className="p-2">{row.condition}</td>
                                    <td className="p-2 font-semibold">{row.price}</td>
                                    <td className="p-2">
                                      <a
                                        href={row.source}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[#8538C8] inline-flex items-center gap-0.5 hover:underline"
                                      >
                                        Link <ExternalLink className="w-3 h-3" />
                                      </a>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {m.structured.budgetPlan?.length > 0 && m.structured.calculatorTotals && (
                          <div className="bg-white rounded-xl p-3.5 border border-slate-100 sm:col-span-2 space-y-3 overflow-x-auto">
                            <p className="text-xs font-bold text-[#101C45] flex items-center gap-1.5">
                              <Calculator className="w-3.5 h-3.5 text-[#8538C8]" /> BozorStat Profit Calculator &amp; Budjet taqsimoti
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                              <div className="rounded-lg bg-[#F6F7FB] p-2">
                                <span className="text-slate-500 block">Jami mahsulot</span>
                                <span className="font-extrabold text-[#101C45]">{m.structured.calculatorTotals.totalQty} dona</span>
                              </div>
                              <div className="rounded-lg bg-[#F6F7FB] p-2">
                                <span className="text-slate-500 block">Zaxira ({m.structured.calculatorTotals.reservePct}%)</span>
                                <span className="font-extrabold text-[#8538C8]">${m.structured.calculatorTotals.reserveUsd.toLocaleString()}</span>
                              </div>
                              <div className="rounded-lg bg-[#F6F7FB] p-2">
                                <span className="text-slate-500 block">Jami tushum</span>
                                <span className="font-extrabold text-[#101C45]">{formatUZS(m.structured.calculatorTotals.totalRevenueUzs)}</span>
                              </div>
                              <div className="rounded-lg bg-emerald-50 p-2">
                                <span className="text-emerald-700 block">Sof foyda</span>
                                <span className="font-extrabold text-emerald-700">
                                  {formatUZS(m.structured.calculatorTotals.totalNetProfitUzs)} (~${m.structured.calculatorTotals.totalNetProfitUsd})
                                </span>
                              </div>
                            </div>
                            <table className="w-full text-left text-[11px]">
                              <thead className="bg-[#F6F7FB] text-slate-500">
                                <tr>
                                  <th className="p-2">Model</th>
                                  <th className="p-2">Soni</th>
                                  <th className="p-2">Sotish narxi</th>
                                  <th className="p-2">Break-even</th>
                                  <th className="p-2">Sof foyda</th>
                                  <th className="p-2">Marja</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {m.structured.budgetPlan.map((bp, bIdx) => (
                                  <tr key={bIdx}>
                                    <td className="p-2 font-bold text-[#101C45]">{bp.model}</td>
                                    <td className="p-2 font-bold">{bp.qty}</td>
                                    <td className="p-2">{formatUZS(bp.unitSelling)}</td>
                                    <td className="p-2">{formatUZS(bp.breakEvenPrice)}</td>
                                    <td className="p-2 font-bold text-emerald-600">{formatUZS(bp.totalNetProfit)}</td>
                                    <td className="p-2">{bp.margin}%</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {m.structured.risks?.length > 0 && (
                          <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-200/70 sm:col-span-2 flex items-start gap-2 text-xs text-amber-800">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{m.structured.risks.join(' ')}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8538C8] bg-purple-50 px-4 py-3 rounded-xl w-fit animate-pulse">
                <Sparkles className="w-4 h-4" /> {t.ai.thinking}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t border-slate-100 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.ai.inputPlaceholder}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="bozor-gradient text-white px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <span>{t.ai.send}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
