import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CV Download Ready',
  robots: { index: false, follow: false },
};

export default function CVThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
