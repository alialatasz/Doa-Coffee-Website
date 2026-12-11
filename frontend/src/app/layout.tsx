import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import LiquidGlassFilters from '@/components/LiquidGlassFilters';

export const metadata: Metadata = {
  title: 'DOA Coffee — Specialty Coffee Roastery & E-Commerce',
  description: 'Curated single-origin Indonesian specialty coffee with direct trade transparency.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('doa-coffee-theme');
                if (storedTheme) {
                  const parsed = JSON.parse(storedTheme);
                  if (parsed && parsed.state && parsed.state.theme === 'light') {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {
                document.documentElement.classList.add('dark');
              }
            `,
          }}
        />
      </head>
      <body 
        className="min-h-screen antialiased selection:bg-amber-500 selection:text-stone-950 transition-colors duration-300"
        suppressHydrationWarning
      >
        <LiquidGlassFilters />
        <Navbar />
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
