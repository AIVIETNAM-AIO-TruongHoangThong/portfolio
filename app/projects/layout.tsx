import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected systems across applied AI research, production RAG platforms (SiteBotic), open data lakehouses, machine learning, and data engineering.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
