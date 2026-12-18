'use client';

import Link from 'next/link';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    short: 'IN',
    href: 'https://www.linkedin.com/in/thongtr/',
  },
  {
    label: 'GitHub',
    short: 'GH',
    href: 'https://github.com/AIVIETNAM-AIO-TruongHoangThong',
  },
  {
    label: 'YouTube',
    short: 'YT',
    href: 'https://www.youtube.com/@thongtruongnhaonhao',
  },
  {
    label: 'Zalo',
    short: 'ZL',
    href: 'https://zalo.me/84859864079',
  },
  {
    label: 'WhatsApp',
    short: 'WA',
    href: 'https://wa.me/84859864079',
  },
];

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'CV', href: '/cv' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-subtle-light dark:bg-[#161513] text-stone-700 dark:text-stone-300 pt-16 pb-10 border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-stone-200 dark:border-stone-800 pb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-8 w-8 rounded-lg bg-primary text-white flex items-center justify-center font-display text-base font-semibold">
                T
              </span>
              <span className="font-display font-medium text-2xl tracking-tight text-stone-900 dark:text-stone-100">
                Thong Truong
              </span>
            </div>

            <h3 className="text-2xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
              Ready to collaborate?
            </h3>
            <p className="text-stone-600 dark:text-stone-400 max-w-md mb-7 text-sm leading-relaxed">
              AI Engineer specializing in production machine learning, RAG systems, and scalable cloud architectures.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="h-10 w-10 rounded-full border border-stone-300 dark:border-stone-700 bg-surface-light/70 dark:bg-surface-dark/70 text-stone-600 dark:text-stone-300 hover:border-primary dark:hover:border-primary-light hover:text-primary dark:hover:text-primary-light flex items-center justify-center transition-colors text-xs font-medium"
                >
                  {item.short}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-stone-600 dark:text-stone-400 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-5">
              Contact
            </h4>
            <ul className="space-y-3.5 text-sm text-stone-600 dark:text-stone-400">
              <li className="flex items-start gap-2.5">
                <span className="material-icons text-primary dark:text-primary-light text-base mt-0.5">
                  email
                </span>
                <a
                  href="mailto:contact@thongtruong.com"
                  className="hover:text-primary dark:hover:text-primary-light transition-colors"
                >
                  contact@thongtruong.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-icons text-primary dark:text-primary-light text-base mt-0.5">
                  phone
                </span>
                <a
                  href="tel:+84859864079"
                  className="hover:text-primary dark:hover:text-primary-light transition-colors"
                >
                  (+84) 85 986 4079
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-icons text-primary dark:text-primary-light text-base mt-0.5">
                  place
                </span>
                <span>Ho Chi Minh City, Vietnam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500 dark:text-stone-400">
          <p>© {new Date().getFullYear()} Thong Truong. All rights reserved.</p>
          <p>AI Engineering &amp; Cloud Architecture</p>
        </div>
      </div>
    </footer>
  );
}
