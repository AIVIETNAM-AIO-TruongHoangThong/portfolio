import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background across software engineering, cloud architecture (AWS SAA-C03), data engineering, and applied AI research through AI VIET NAM.',
  alternates: { canonical: '/about/' },
};

const PILLARS = [
  {
    title: 'AI & ML Foundations',
    items: ['Machine Learning & Deep Learning', 'Computer Vision & NLP', 'Transformers & Embeddings', 'Statistical Evaluation'],
  },
  {
    title: 'Production AI Systems',
    items: ['RAG & Vector Search (pgvector)', 'LLM & Agent Workflows', 'FastAPI & Async Workers', 'End-to-End Telemetry'],
  },
  {
    title: 'Cloud Architecture',
    items: ['AWS & Google Cloud', 'Distributed & Resilient Systems', 'Docker & CI/CD'],
  },
];

export default function AboutPage() {
  return (
    <>
      <Navigation />

      <main className="pt-20 min-h-screen bg-canvas-light dark:bg-canvas-dark transition-colors duration-300">
        <section className="py-20 lg:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-4">
            About
          </p>

          <h1 className="text-4xl md:text-6xl font-display font-medium text-stone-900 dark:text-stone-100 mb-10 leading-tight">
            AI Engineer
          </h1>

          <div className="space-y-6 text-base sm:text-lg text-stone-700 dark:text-stone-300 leading-relaxed">
            <p className="text-xl text-stone-900 dark:text-stone-100 font-medium">
              I am an AI Engineer focused on building reliable, production-ready AI systems.
            </p>

            <p>
              My engineering foundation was built in traditional software development — designing backend APIs, optimizing relational databases, and writing clean, maintainable code in Java and Python. Over time, I expanded that foundation into machine learning, applied AI systems, and cloud architecture.
            </p>

            <h2 className="text-2xl sm:text-3xl font-display font-medium pt-6 text-stone-900 dark:text-stone-100">
              Engineering Across Three Pillars
            </h2>

            <p>
              Building AI products that deliver real business outcomes requires end-to-end fluency — from understanding how models behave under the hood to architecting the backend services and cloud infrastructure that run them securely at scale.
            </p>

            <div className="my-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 p-6 shadow-sm"
                >
                  <h3 className="font-display font-medium text-lg text-stone-900 dark:text-stone-100 mb-3">
                    {pillar.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary dark:bg-primary-light shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p>
              Backed by formal computer science training (B.S. Information Technology), intensive AI/ML research through AI VIET NAM, and cloud architecture experience across AWS and Google Cloud, I bridge the gap between modeling, systems engineering, and cloud infrastructure.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors shadow-sm"
              >
                <span>Explore Projects</span>
                <span className="material-icons text-base">arrow_forward</span>
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-300 dark:border-stone-700 bg-surface-light dark:bg-surface-dark text-stone-800 dark:text-stone-200 hover:border-primary dark:hover:border-primary-light text-sm font-medium transition-colors"
              >
                <span>View CV</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
