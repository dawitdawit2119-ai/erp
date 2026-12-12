import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AgriCoop ERP',
  description: 'Offline-first ERP for Ethiopian agricultural cooperatives',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="am">
      <body>{children}</body>
    </html>
  );
}
