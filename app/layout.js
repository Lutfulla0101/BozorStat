import './globals.css';
import { LanguageProvider } from '@/components/LanguageContext';
import { AuthProvider } from '@/components/AuthContext';

export const metadata = {
  title: 'BozorStat — E-Commerce Analytics & AI Intelligence for Uzbekistan',
  description:
    'Интеллектуальная аналитическая SaaS-платформа для продавцов Узбекистана: Uzum Market, Olcha.uz, Asaxiy, Sello, ZoodMall.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-[#F6F7FB] text-[#17213B] font-sans antialiased">
        <LanguageProvider>
          <AuthProvider>{children}</AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
