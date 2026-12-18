'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'CV', href: '/cv' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isRouteActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href);

  return (
    <nav className="fixed top-0 w-full z-50 bg-canvas-light/85 dark:bg-canvas-dark/85 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-3 group"
          >
            <span className="h-9 w-9 rounded-lg bg-primary text-white flex items-center justify-center font-display text-lg font-semibold shadow-sm group-hover:bg-primary-hover transition-colors">
              T
            </span>
            <span className="font-display font-medium text-xl tracking-tight text-stone-900 dark:text-stone-100">
              Thong Truong
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 rounded-full bg-subtle-light/90 dark:bg-subtle-dark/90 p-1 border border-stone-200/80 dark:border-stone-800">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                    active
                      ? 'bg-surface-light dark:bg-surface-dark text-stone-900 dark:text-stone-100 font-medium shadow-sm'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors shadow-sm"
            >
              Get in Touch
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
            >
              <span className="material-icons text-xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-200/80 dark:border-stone-800/80">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-2.5 text-sm rounded-xl transition-colors ${
                      active
                        ? 'bg-subtle-light dark:bg-subtle-dark text-primary dark:text-primary-light font-medium'
                        : 'text-stone-600 dark:text-stone-300 hover:bg-subtle-light/60 dark:hover:bg-subtle-dark/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
