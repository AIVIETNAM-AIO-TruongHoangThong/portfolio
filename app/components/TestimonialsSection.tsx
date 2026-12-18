'use client';

import Image from 'next/image';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-subtle-light/60 dark:bg-[#161513] relative border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-3">
            Endorsement
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-stone-900 dark:text-stone-100">
            What People Say
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-surface-light dark:bg-surface-dark p-8 md:p-12 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 hidden sm:flex w-11 h-11 rounded-full bg-primary/10 dark:bg-primary-light/10 items-center justify-center text-primary dark:text-primary-light">
                <span className="material-icons text-xl">format_quote</span>
              </div>

              <div className="flex-1">
                <blockquote className="font-display italic text-xl md:text-2xl text-stone-800 dark:text-stone-200 leading-relaxed mb-8">
                  &ldquo;Thong is a talented AI Engineer and technical leader with strong execution and system architecture skills. While our company is moving in a different strategic and cultural direction, I genuinely believe his strengths will be an excellent fit in the right environment. He brings technical clarity, database performance, and robust system designs to teams, and any organization looking for a capable AI Engineer would benefit from his contributions.&rdquo;
                </blockquote>

                <div className="flex items-center gap-4 pt-6 border-t border-stone-200/80 dark:border-stone-800">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-stone-200 dark:border-stone-700 flex-shrink-0">
                    <Image
                      src="/testimonials/Bryan_Hoang-Nexus_Tech_Global.png"
                      alt="Bryan Hoang — Founder & CEO, Nexus Tech Global"
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div>
                    <h3 className="font-display font-medium text-lg text-stone-900 dark:text-stone-100">
                      Bryan Hoang
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      Founder &amp; CEO, Nexus Tech Global
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
