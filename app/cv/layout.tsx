import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'CV & Resume',
    template: '%s | Thong Truong',
  },
  description:
    'Curriculum Vitae of Truong Hoang Thong — Software Engineer specializing in Cloud, Data & Applied AI Systems.',
  alternates: { canonical: '/cv/' },
};

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return children;
}
