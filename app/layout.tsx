import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HomeGymConfig – Build Your Perfect Home Gym in 30 Seconds',
  description:
    'Enter your budget, space, and goals and get a fully optimized home gym equipment list with prices and links.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

