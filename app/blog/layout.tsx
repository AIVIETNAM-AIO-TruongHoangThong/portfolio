import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Blog',
    template: '%s | Thong Truong',
  },
  description:
    'Essays on software engineering, AI systems architecture, data science vs. AI, and building reliable production systems.',
  alternates: { canonical: '/blog/' },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
