'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import TestimonialsSection from './components/TestimonialsSection';

const AWS_VALIDATION_CODE = 'd01693cef25c4023a988848f29cfa862';

export default function HomePage() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyValidationCode = async () => {
    try {
      await navigator.clipboard.writeText(AWS_VALIDATION_CODE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-canvas-light dark:bg-canvas-dark transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-8">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-stone-200 dark:border-stone-800 bg-surface-light dark:bg-surface-dark shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-medium tracking-wide text-stone-700 dark:text-stone-300">
                    Software &amp; AI Engineer
                  </span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-medium text-stone-900 dark:text-stone-100 leading-[1.08] tracking-tight">
                  Thong Truong
                  <span className="block mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-display italic font-normal text-primary dark:text-primary-light leading-tight">
                    Building production AI systems across the cloud.
                  </span>
                </h1>
              </div>

              <p className="text-lg sm:text-xl text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
                Software engineer combining foundational machine learning with scalable backend engineering and cloud architecture to ship reliable, real-world AI products.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors shadow-sm"
                >
                  <span>View Projects</span>
                  <span className="material-icons text-base">arrow_forward</span>
                </Link>

                <Link
                  href="/cv"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-stone-300 dark:border-stone-700 bg-surface-light dark:bg-surface-dark text-stone-800 dark:text-stone-200 hover:border-primary dark:hover:border-primary-light hover:text-primary dark:hover:text-primary-light text-sm font-medium transition-colors"
                >
                  <span>View CV &amp; Resume</span>
                </Link>
              </div>

              <div className="pt-8 border-t border-stone-200/80 dark:border-stone-800">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
                  Core Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Machine Learning',
                    'Deep Learning',
                    'GenAI & RAG Systems',
                    'Computer Vision',
                    'NLP',
                    'Cloud Architecture',
                  ].map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full bg-subtle-light dark:bg-subtle-dark border border-stone-200/80 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-sm lg:max-w-md">
                <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-3 border border-stone-200 dark:border-stone-800 shadow-sm">
                  <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-stone-100 dark:bg-stone-900">
                    <Image
                      src="/profile.jpg"
                      alt="Thong Truong — Portrait"
                      width={400}
                      height={533}
                      className="w-full h-full object-cover"
                      priority
                      unoptimized
                    />
                  </div>
                  <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                    <span>Ho Chi Minh City, Vietnam</span>
                    <span className="font-medium text-primary dark:text-primary-light">
                      AI Engineer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="py-24 bg-surface-light dark:bg-surface-dark border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-2">
                Selected Works
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-medium text-stone-900 dark:text-stone-100">
                Production Systems &amp; Applied Research
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary dark:text-primary-light hover:underline group"
            >
              <span>View all projects</span>
              <span className="material-icons text-base group-hover:translate-x-0.5 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* Card 1: SiteBotic */}
            <div className="lg:col-span-7 md:col-span-2 group bg-canvas-light dark:bg-canvas-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors flex flex-col justify-between overflow-hidden shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                <div className="absolute top-3.5 left-3.5 z-10 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-xs font-medium backdrop-blur-sm">
                    Applied AI
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-medium backdrop-blur-sm flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Production
                  </span>
                </div>
                <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-stone-900/75 text-stone-200 text-xs font-mono backdrop-blur-sm">
                  2025
                </span>
                <Image
                  src="/sitebotic-thumbnail.png"
                  alt="SiteBotic AI Chatbot Platform"
                  width={800}
                  height={450}
                  className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-primary dark:text-primary-light mb-2">
                    Flagship Production Platform
                  </p>
                  <h3 className="text-2xl font-display font-medium text-stone-900 dark:text-stone-100 mb-2.5">
                    SiteBotic
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                    Production-grade RAG platform featuring automated Crawl4AI web extraction, pgvector semantic search, and customizable embeddable AI agents.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {['FastAPI', 'React', 'TypeScript', 'pgvector', 'Dramatiq', 'Redis', 'Docker'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-surface-light dark:bg-surface-dark text-xs text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-stone-200/80 dark:border-stone-800">
                  <a
                    href="https://app.sitebotic.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-medium transition-colors"
                  >
                    <span className="material-icons text-sm">open_in_new</span>
                    Launch App
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: Player Style Clustering */}
            <div className="lg:col-span-5 md:col-span-2 group bg-canvas-light dark:bg-canvas-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors flex flex-col justify-between overflow-hidden shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-amber-600/90 text-white text-xs font-medium backdrop-blur-sm">
                    AIO Research
                  </span>
                </div>
                <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-stone-900/75 text-stone-200 text-xs font-mono backdrop-blur-sm">
                  2026
                </span>
                <Image
                  src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800"
                  alt="Player Style Clustering from Football Event Data"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
                    Module 02 Research Paper
                  </p>
                  <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-2.5">
                    Player Style Clustering
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                    Tactical behavioral profiling across 1,140 matches. Built robust preprocessing pipelines and applied K-Means clustering for actionable scouting insights.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {['K-Means', 'RobustScaler', 'StatsBomb', 'KNN Stability', 'PCA'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-surface-light dark:bg-surface-dark text-xs text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-stone-200/80 dark:border-stone-800">
                  <a
                    href="/reports/interactive/all_players_clustering.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-primary-light/10 border border-primary/25 dark:border-primary-light/25 text-xs font-medium text-primary dark:text-primary-light hover:bg-primary/15 transition-colors"
                  >
                    <span className="material-icons text-sm">bubble_chart</span>
                    Interactive Demo
                  </a>
                  <a
                    href="https://youtu.be/x0ZeIlDp7_4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    <span className="material-icons text-sm">play_circle</span>
                    YouTube
                  </a>
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/player-style-clustering"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    <span className="material-icons text-sm">code</span>
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: Multimodal Similarity Matching */}
            <div className="lg:col-span-4 md:col-span-1 group bg-canvas-light dark:bg-canvas-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors flex flex-col justify-between overflow-hidden shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-xs font-medium backdrop-blur-sm">
                    AIO Research
                  </span>
                </div>
                <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-stone-900/75 text-stone-200 text-xs font-mono backdrop-blur-sm">
                  2026
                </span>
                <Image
                  src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=800"
                  alt="Similarity Matching for Images and Texts"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-display font-medium text-stone-900 dark:text-stone-100 mb-2">
                    Similarity Matching (CLIP)
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
                    Benchmarking image-text similarity models with ResNet50 baseline, Least-Squares projection, and OpenAI CLIP.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {['ResNet50', 'CLIP', 'PyTorch'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-surface-light dark:bg-surface-dark text-xs text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3.5 border-t border-stone-200/80 dark:border-stone-800">
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/AIO2026-Conquer-Module-01"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    <span className="material-icons text-xs">code</span>
                    GitHub
                  </a>
                  <a
                    href="https://www.youtube.com/watch?v=CljX-IhiE7w&t=1432s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    <span className="material-icons text-xs">play_circle</span>
                    YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* Card 4: Customer 360 Risk Scoring */}
            <div className="lg:col-span-4 md:col-span-1 group bg-canvas-light dark:bg-canvas-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors flex flex-col justify-between overflow-hidden shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-xs font-medium backdrop-blur-sm">
                    Data Engineering
                  </span>
                </div>
                <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-stone-900/75 text-stone-200 text-xs font-mono backdrop-blur-sm">
                  2025
                </span>
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
                  alt="Customer 360 Risk Scoring System"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-display font-medium text-stone-900 dark:text-stone-100 mb-2">
                    Customer 360 Risk Scoring
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
                    End-to-end data pipeline building 360-degree customer views and risk analytics with PySpark, Airflow, and Metabase.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {['PySpark', 'Airflow', 'PostgreSQL'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-surface-light dark:bg-surface-dark text-xs text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3.5 border-t border-stone-200/80 dark:border-stone-800">
                  <a
                    href="https://github.com/23210287thongtruong/customer360-risk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    <span className="material-icons text-xs">code</span>
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Card 5: Book Recommendation System */}
            <div className="lg:col-span-4 md:col-span-2 group bg-canvas-light dark:bg-canvas-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors flex flex-col justify-between overflow-hidden shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-xs font-medium backdrop-blur-sm">
                    ML &amp; Web
                  </span>
                </div>
                <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-stone-900/75 text-stone-200 text-xs font-mono backdrop-blur-sm">
                  2025
                </span>
                <Image
                  src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800"
                  alt="Book Recommendation System"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-display font-medium text-stone-900 dark:text-stone-100 mb-2">
                    Book Recommendation System
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
                    Hybrid recommendation engine combining collaborative filtering (SVD) and content-based filtering (TF-IDF) with React UI.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {['Scikit-learn', 'FastAPI', 'React'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-surface-light dark:bg-surface-dark text-xs text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3.5 border-t border-stone-200/80 dark:border-stone-800">
                  <a
                    href="https://github.com/23210287thongtruong/recommendation-system"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    <span className="material-icons text-xs">code</span>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Degrees */}
      <section className="py-24 bg-canvas-light dark:bg-canvas-dark border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 border-b border-stone-200 dark:border-stone-800 pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-2">
              Credentials &amp; Education
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-stone-900 dark:text-stone-100">
              Certifications &amp; Degrees
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: AWS SAA */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-7 border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 dark:bg-primary-light/10 text-primary dark:text-primary-light flex items-center justify-center border border-primary/20 dark:border-primary-light/20">
                    <span className="material-icons text-xl">verified</span>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Amazon Web Services
                  </span>
                </div>

                <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                  AWS Certified Solutions Architect – Associate
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
                  Validated expertise in designing resilient, high-performing, secure, and cost-optimized distributed architectures on AWS.
                </p>

                <div className="rounded-xl bg-subtle-light dark:bg-subtle-dark border border-stone-200/80 dark:border-stone-800 p-3 space-y-1.5">
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    Valid Dec 16, 2026 – Dec 16, 2029
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-[11px] text-stone-800 dark:text-stone-200 truncate">
                      {AWS_VALIDATION_CODE}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyValidationCode}
                      className="shrink-0 text-[11px] font-medium text-primary dark:text-primary-light hover:underline"
                    >
                      {copiedCode ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <a
                href="https://aws.amazon.com/verification"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary dark:text-primary-light hover:underline mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800 group"
              >
                <span>Verify on AWS</span>
                <span className="material-icons text-xs group-hover:translate-x-0.5 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>

            {/* Card 2: Google Cloud */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-7 border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 dark:bg-primary-light/10 text-primary dark:text-primary-light flex items-center justify-center border border-primary/20 dark:border-primary-light/20">
                    <span className="material-icons text-xl">cloud</span>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Google Cloud · Coursera
                  </span>
                </div>
                <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                  Google Cloud Data Engineer Specialization
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Comprehensive specialization covering Google Cloud infrastructure, data pipelines, and scalable analytics architectures.
                </p>
              </div>
              <a
                href="https://www.coursera.org/account/accomplishments/specialization/LYM33YOBPSG0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary dark:text-primary-light hover:underline mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800 group"
              >
                <span>Verify Credential</span>
                <span className="material-icons text-xs group-hover:translate-x-0.5 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>

            {/* Card 3: Java Specialization */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-7 border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 dark:bg-primary-light/10 text-primary dark:text-primary-light flex items-center justify-center border border-primary/20 dark:border-primary-light/20">
                    <span className="material-icons text-xl">code</span>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Duke University · Coursera
                  </span>
                </div>
                <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                  Java Programming Fundamentals Specialization
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Foundational training in core programming concepts, software engineering, and object-oriented design using Java.
                </p>
              </div>
              <a
                href="https://www.coursera.org/account/accomplishments/specialization/FHEWGD14O2HV"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary dark:text-primary-light hover:underline mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800 group"
              >
                <span>Verify Credential</span>
                <span className="material-icons text-xs group-hover:translate-x-0.5 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>

            {/* Card 4: AIO */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-7 border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 dark:bg-primary-light/10 text-primary dark:text-primary-light flex items-center justify-center border border-primary/20 dark:border-primary-light/20">
                    <span className="material-icons text-xl">psychology</span>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    AIO · AI VIET NAM
                  </span>
                </div>
                <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                  AI VIET NAM – AIO 2026
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Intensive academic program focusing on machine learning, deep learning, computer vision, and natural language processing.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800">
                <a
                  href="https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary dark:text-primary-light hover:underline"
                >
                  <span>Module 01</span>
                  <span className="material-icons text-xs">arrow_forward</span>
                </a>
                <a
                  href="https://lms.aivietnam.edu.vn/verification/accomplishments/79530055"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary dark:text-primary-light hover:underline"
                >
                  <span>Module 02</span>
                  <span className="material-icons text-xs">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Card 5: UIT Degree */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-7 border border-stone-200 dark:border-stone-800 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                    <span className="material-icons text-xl">school</span>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    UIT · VNUHCM
                  </span>
                </div>
                <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                  B.S. Information Technology
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Rigorous computer science curriculum covering data structures, algorithms, databases, and software engineering. Graduated with a &ldquo;Very Good&rdquo; classification.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800">
                <span className="material-icons text-sm text-emerald-600 dark:text-emerald-400">
                  workspace_premium
                </span>
                <span>Academic Degree · GPA 3.5 / 4.0</span>
              </div>
            </div>

            {/* Card 6: USSH Degree */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-7 border border-stone-200 dark:border-stone-800 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-stone-500/10 text-stone-700 dark:text-stone-300 flex items-center justify-center border border-stone-500/20">
                    <span className="material-icons text-xl">translate</span>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    USSH · VNUHCM
                  </span>
                </div>
                <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-3">
                  B.A. Japanese Studies
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  In-depth study of Japanese language, culture, society, and cross-cultural communication. Certified JLPT N2.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800">
                <span className="material-icons text-sm text-stone-500 dark:text-stone-400">
                  workspace_premium
                </span>
                <span>Academic Degree · JLPT N2</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-24 bg-surface-light dark:bg-surface-dark border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-medium text-stone-900 dark:text-stone-100 mb-5">
            Looking for an AI Engineer?
          </h2>
          <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed mb-9">
            I combine machine learning foundations, cloud architecture, and backend systems engineering to build and scale reliable production applications.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors shadow-sm"
          >
            <span>Get in Touch</span>
            <span className="material-icons text-base">arrow_forward</span>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
