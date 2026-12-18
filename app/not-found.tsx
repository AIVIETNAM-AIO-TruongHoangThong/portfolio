import Link from 'next/link';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark flex flex-col justify-between transition-colors duration-300">
      <Navigation />

      <main className="flex-grow flex items-center justify-center px-4 pt-28 pb-20">
        <div className="max-w-xl w-full rounded-2xl border border-stone-200 dark:border-stone-800 bg-surface-light dark:bg-surface-dark p-8 md:p-12 shadow-sm text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-3">
            404 · Not Found
          </p>

          <h1 className="text-4xl md:text-5xl font-display font-medium text-stone-900 dark:text-stone-100 tracking-tight mb-4">
            Page not found
          </h1>

          <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed mb-8">
            The page you are looking for may have been moved, renamed, or removed.
          </p>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors shadow-sm"
          >
            <span className="material-icons text-base">arrow_back</span>
            <span>Return Home</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
