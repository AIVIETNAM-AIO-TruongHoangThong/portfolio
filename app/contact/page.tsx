'use client';

import { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [state, handleSubmit] = useForm('mykgzwwg');
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    message: '',
  }));

  if (state.succeeded) {
    return (
      <>
        <Navigation />
        <main className="flex-grow pt-32 pb-20 min-h-screen bg-canvas-light dark:bg-canvas-dark flex items-center transition-colors duration-300">
          <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 p-8 sm:p-12 shadow-sm">
              <span className="material-icons text-5xl text-primary dark:text-primary-light mb-4">
                check_circle
              </span>
              <h1 className="text-3xl sm:text-4xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                Message Sent Successfully
              </h1>
              <p className="text-base text-stone-600 dark:text-stone-400 mb-8 leading-relaxed">
                Thank you for reaching out. I&apos;ll get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-medium text-white bg-primary hover:bg-primary-hover transition-colors shadow-sm"
              >
                Send Another Message
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Navigation />

      <main className="flex-grow pt-20 min-h-screen bg-canvas-light dark:bg-canvas-dark transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column - Info */}
            <div className="lg:col-span-5 flex flex-col">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-4">
                  Get in Touch
                </p>

                <h1 className="text-4xl lg:text-5xl font-display font-medium text-stone-900 dark:text-stone-100 mb-5 leading-tight">
                  Let&apos;s build something{' '}
                  <span className="italic text-primary dark:text-primary-light">resilient.</span>
                </h1>

                <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed mb-10">
                  AI Engineer experienced in machine learning systems, RAG applications, and scalable backend &amp; cloud architecture.
                </p>

                <div className="space-y-4">
                  <a
                    href="mailto:contact@thongtruong.com"
                    className="flex items-center p-4 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 bg-surface-light dark:bg-surface-dark transition-colors group shadow-sm"
                  >
                    <div className="h-11 w-11 rounded-xl bg-primary/10 dark:bg-primary-light/10 flex items-center justify-center text-primary dark:text-primary-light mr-4 shrink-0">
                      <span className="material-icons text-xl">email</span>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mb-0.5">Direct Email</p>
                      <p className="text-stone-900 dark:text-stone-100 font-medium text-base group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                        contact@thongtruong.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+84859864079"
                    className="flex items-center p-4 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 bg-surface-light dark:bg-surface-dark transition-colors group shadow-sm"
                  >
                    <div className="h-11 w-11 rounded-xl bg-primary/10 dark:bg-primary-light/10 flex items-center justify-center text-primary dark:text-primary-light mr-4 shrink-0">
                      <span className="material-icons text-xl">phone</span>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mb-0.5">Phone / WhatsApp / Zalo</p>
                      <p className="text-stone-900 dark:text-stone-100 font-medium text-base group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                        (+84) 85 986 4079
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-surface-light dark:bg-surface-dark p-8 lg:p-11 border border-stone-200 dark:border-stone-800 shadow-sm space-y-6"
              >
                <div className="border-b border-stone-200 dark:border-stone-800 pb-5">
                  <h2 className="text-2xl font-display font-medium text-stone-900 dark:text-stone-100">
                    Send a Message
                  </h2>
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
                    Share a bit about your role, project, or collaboration idea.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="block w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-canvas-light dark:bg-canvas-dark text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-primary dark:focus:border-primary-light py-3 px-4 text-sm transition-colors"
                      required
                    />
                    <ValidationError prefix="Name" field="name" errors={state.errors} />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      className="block w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-canvas-light dark:bg-canvas-dark text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-primary dark:focus:border-primary-light py-3 px-4 text-sm transition-colors"
                      required
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project or opportunity..."
                    rows={6}
                    className="block w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-canvas-light dark:bg-canvas-dark text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-primary dark:focus:border-primary-light py-3 px-4 text-sm transition-colors resize-none"
                    required
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-medium text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{state.submitting ? 'Sending...' : 'Send Message'}</span>
                  <span className="material-icons text-base">
                    {state.submitting ? 'hourglass_empty' : 'send'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
