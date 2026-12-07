'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/dashboard/ProductCard';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import EmptyState from '@/components/dashboard/EmptyState';
import { useLanguage } from '@/components/LanguageContext';

export default function FavoritesPage() {
  const { t } = useLanguage();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = () => {
    fetch('/api/favorites')
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const toggleFavorite = async (productId) => {
    await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  if (loading) return <LoadingSkeleton rows={3} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101C45]">{t.favorites.title}</h1>
        <p className="text-sm text-slate-500 mt-1">{t.favorites.subtitle}</p>
      </div>

      {products.length === 0 ? (
        <EmptyState
          title={t.favorites.emptyTitle}
          description={t.favorites.emptyDesc}
          action={
            <Link href="/dashboard/products" className="px-4 py-2 rounded-xl bozor-gradient text-white text-xs font-semibold">
              {t.favorites.goHunter}
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} isFavorite={true} onToggleFavorite={toggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}
