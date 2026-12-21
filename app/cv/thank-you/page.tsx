'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function CVThankYouPage() {
  const router = useRouter();

  useEffect(() => {
    const hasSubmitted = sessionStorage.getItem('cv_form_submitted');

    if (!hasSubmitted) {
      router.push('/cv');
      return;
    }

    sessionStorage.removeItem('cv_form_submitted');
  }, [router]);

  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark flex flex-col justify-between transition-colors duration-300">
      <Navigation />

      <main className="flex-grow pt-32 pb-20 flex items-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 p-8 sm:p-12 shadow-sm">
            <span className="material-icons text-5xl text-primary dark:text-primary-light mb-4">
              check_circle
            </span>
            <h1 className="text-3xl sm:text-4xl font-display font-medium text-stone-900 dark:text-stone-100 mb-4">
              Thanks for your interest!
            </h1>
            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 mb-8 leading-relaxed">
              I&apos;ve received your request and sent you my CV. You can also download it directly below.
            </p>

            <div className="space-y-6">
              <a
                href="https://drive.google.com/file/d/1033x5fGBokA9kwlq2C2r1H6WIJnezTT-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-primary hover:bg-primary-hover transition-colors shadow-sm"
              >
                <span className="material-icons text-lg">download</span>
                <span>Download CV</span>
              </a>

              <div className="pt-6 border-t border-stone-200 dark:border-stone-800">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-primary dark:text-primary-light hover:underline text-sm font-medium"
                >
                  <span className="material-icons text-base">arrow_back</span>
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
