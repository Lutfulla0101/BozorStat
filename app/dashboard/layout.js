'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import Topbar from '@/components/dashboard/Topbar';
import { useAuth } from '@/components/AuthContext';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import WelcomePlansModal from '@/components/dashboard/WelcomePlansModal';

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPlansModal, setShowPlansModal] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!loading && user) {
      const fromUrl = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('welcome') === 'plans';
      const fromStorage = typeof window !== 'undefined' && localStorage.getItem('bozorstat_show_plans') === '1';
      if (fromUrl || fromStorage) {
        const timer = setTimeout(() => setShowPlansModal(true), 0);
        return () => clearTimeout(timer);
      }
    }
  }, [loading, user]);

  const handleClosePlans = () => {
    setShowPlansModal(false);
    try {
      localStorage.removeItem('bozorstat_show_plans');
      if (typeof window !== 'undefined' && window.location.search.includes('welcome=plans')) {
        router.replace('/dashboard');
      }
    } catch {}
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F7FB] p-8">
        <LoadingSkeleton rows={4} />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar onOpenMobile={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
      <WelcomePlansModal open={showPlansModal} onClose={handleClosePlans} />
    </div>
  );
}
