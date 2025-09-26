import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ZHOPPER - Best Online Shopping Deals & Discounts',
  description: 'Find the best deals and discounts from Amazon, Flipkart, Myntra and 200+ more online shopping websites in India. Save up to 90% on fashion, electronics, and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}