'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const projects = [
  {
    id: 8,
    title: 'Player Style Clustering from Football Event Data',
    description:
      'Unsupervised machine learning study discovering tactical player archetypes from StatsBomb event data across 1,140 matches.',
    longDescription:
      'Unsupervised behavioral profiling of 1,016 players across top European leagues using StatsBomb event data. Discovered distinct tactical playing archetypes and position sub-clusters with verified cluster stability.',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
    tags: [
      'K-Means',
      'RobustScaler',
      'Scikit-learn',
      'StatsBomb',
      'Python',
      'KNN Stability',
      'PCA',
    ],
    version: 'AIO Research',
    year: '2026',
    category: 'AI & Research',
    website: 'https://youtu.be/x0ZeIlDp7_4',
    github: 'https://github.com/AIVIETNAM-AIO-TruongHoangThong/player-style-clustering',
    demos: [
      { label: '5 Archetypes Map', href: '/reports/interactive/all_players_clustering.html', icon: 'bubble_chart' },
      { label: 'Forwards Sub-Clusters', href: '/reports/interactive/forwards_clustering.html', icon: 'scatter_plot' },
    ],
  },
  {
    id: 3,
    title: 'Similarity Matching Methods for Images and Texts',
    description:
      'Research project benchmarking image-text similarity models, including ResNet50, Least-Squares projection, and CLIP.',
    longDescription:
      "Led a five-member research team (Trang Giay Trang Team) to implement and benchmark multiple image–text similarity matching approaches, including a baseline (ResNet50 + TF-IDF), a Least-Squares-based linear projection model (W), and OpenAI's CLIP contrastive embedding framework.",
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=800',
    tags: ['ResNet50', 'CLIP', 'NumPy', 'Matplotlib', 'Python'],
    version: 'AIO Research',
    year: '2026',
    category: 'AI & Research',
    website: 'https://www.youtube.com/watch?v=CljX-IhiE7w&t=1432s',
    github: 'https://github.com/AIVIETNAM-AIO-TruongHoangThong/AIO2026-Conquer-Module-01',
  },
  {
    id: 2,
    title: 'SiteBotic',
    description:
      'Production-grade RAG platform that crawls websites, builds vector search knowledge bases, and deploys embeddable AI agents.',
    longDescription:
      'Production-grade applied AI platform enabling organizations to deploy custom AI agents. Engineered automated Crawl4AI ingestion pipelines, PostgreSQL/pgvector semantic search, and Dramatiq/Redis background workers for reliable knowledge base retrieval.',
    image: '/sitebotic-thumbnail.png',
    tags: ['FastAPI', 'React', 'TypeScript', 'pgvector', 'Dramatiq', 'Redis', 'Docker'],
    version: 'Production',
    year: '2025',
    category: 'Applied AI',
    liveApp: 'https://app.sitebotic.com',
  },
  {
    id: 4,
    title: 'Customer 360 Risk Scoring System',
    description:
      'End-to-end data engineering solution building Customer 360 views and risk analytics with ETL pipelines.',
    longDescription:
      'Data engineering platform with ETL pipelines for data extraction & transformation, Apache Spark for distributed analytics, Airflow for workflow orchestration, and Metabase BI dashboards.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    tags: ['Apache Spark', 'PySpark', 'Apache Airflow', 'PostgreSQL', 'Metabase'],
    version: 'University',
    year: '2025',
    category: 'Data Engineering',
    github: 'https://github.com/23210287thongtruong/customer360-risk',
  },
  {
    id: 5,
    title: 'Book Recommendation System',
    description:
      'Full-stack ML platform implementing collaborative filtering, content-based filtering, and hybrid algorithms.',
    longDescription:
      'Machine learning recommendation system with collaborative filtering (SVD), content-based filtering (TF-IDF), hybrid engine combining algorithms, and FastAPI REST API with React frontend.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
    tags: ['Scikit-learn', 'FastAPI', 'React', 'TypeScript', 'Vite'],
    version: 'University',
    year: '2025',
    category: 'Machine Learning',
    github: 'https://github.com/23210287thongtruong/recommendation-system',
  },
  {
    id: 6,
    title: 'Pet Clinic Management System',
    description:
      'Java desktop application with complete CRUD operations for veterinary clinic management using DAO pattern.',
    longDescription:
      'Desktop application implementing DAO pattern for clean architecture, event-driven GUI with Java Swing, CRUD operations for clinic management, and MySQL database integration.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    tags: ['Java', 'Java Swing', 'MySQL', 'JDBC', 'DAO Pattern'],
    version: 'University',
    year: '2025',
    category: 'Desktop App',
    github: 'https://github.com/23210287thongtruong/pet-clinic-management-system',
  },
  {
    id: 7,
    title: 'Real-Time Price Tracker (BGU118)',
    description:
      'Real-time data ingestion platform tracking Bitcoin, gold, and USD-VND rates with automated ETL pipeline.',
    longDescription:
      'Data pipeline with async API calls using httpx for concurrent data fetching, SQLite with SQLModel ORM for time-series data, React + Chart.js for visualizations, and integration with multiple external APIs.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
    tags: ['Python', 'httpx', 'SQLite', 'SQLModel', 'React', 'Chart.js'],
    version: 'University',
    year: '2025',
    category: 'Data Pipeline',
    github: 'https://github.com/23210287thongtruong/bgu118',
  },
];

const categories = [
  { label: 'All Projects', value: 'ALL' },
  { label: 'AI & Research', value: 'AI & Research' },
  { label: 'Applied AI', value: 'Applied AI' },
  { label: 'Data Engineering', value: 'Data Engineering' },
  { label: 'Machine Learning & Systems', value: 'Machine Learning & Systems' },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'ALL') return true;
    if (activeCategory === 'Machine Learning & Systems') {
      return ['Machine Learning', 'Desktop App', 'Data Pipeline'].includes(project.category);
    }
    return project.category === activeCategory;
  });

  return (
    <>
      <Navigation />

      <main className="pt-20 min-h-screen bg-canvas-light dark:bg-canvas-dark transition-colors duration-300">
        {/* Header */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light mb-3">
                Portfolio &amp; Works
              </p>
              <h1 className="text-4xl md:text-6xl font-display font-medium text-stone-900 dark:text-stone-100 mb-6 leading-[1.1]">
                Building production AI systems{' '}
                <span className="italic text-primary dark:text-primary-light">across the cloud.</span>
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                Selected systems spanning retrieval-augmented generation, applied machine learning research, data engineering pipelines, and full-stack applications.
              </p>
            </div>
          </div>
        </section>

        {/* Filter & Projects Bento Grid */}
        <section className="py-16 bg-surface-light dark:bg-surface-dark border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-12 pb-6 border-b border-stone-200 dark:border-stone-800">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.value;
                  const count =
                    cat.value === 'ALL'
                      ? projects.length
                      : cat.value === 'Machine Learning & Systems'
                      ? projects.filter((p) =>
                          ['Machine Learning', 'Desktop App', 'Data Pipeline'].includes(p.category)
                        ).length
                      : projects.filter((p) => p.category === cat.value).length;

                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setActiveCategory(cat.value)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-subtle-light dark:bg-subtle-dark text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-stone-200/80 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-stone-500 dark:text-stone-400">
                Showing <span className="font-semibold text-stone-900 dark:text-stone-100">{filteredProjects.length}</span> projects
              </p>
            </div>

            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                activeCategory === 'ALL' ? 'lg:grid-cols-12' : 'lg:grid-cols-3'
              } gap-6`}
            >
              {filteredProjects.map((project) => {
                const isHero = activeCategory === 'ALL' && project.id === 2;
                const isSpotlight = activeCategory === 'ALL' && project.id === 8;
                const isPair = activeCategory === 'ALL' && (project.id === 3 || project.id === 4);

                const colSpanClass =
                  activeCategory === 'ALL'
                    ? isHero
                      ? 'lg:col-span-8 md:col-span-2'
                      : isSpotlight
                      ? 'lg:col-span-4 md:col-span-2'
                      : isPair
                      ? 'lg:col-span-6 md:col-span-1'
                      : 'lg:col-span-4 md:col-span-1'
                    : '';

                return (
                  <div
                    key={project.id}
                    id={project.title
                      .toLowerCase()
                      .replace(/\s+/g, '-')
                      .replace(/[^a-z0-9-]/g, '')}
                    className={`group bg-canvas-light dark:bg-canvas-dark rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-primary/40 dark:hover:border-primary-light/40 transition-colors flex flex-col justify-between overflow-hidden shadow-sm ${colSpanClass}`}
                  >
                    <div
                      className={`relative overflow-hidden border-b border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 ${
                        isHero ? 'aspect-[16/8]' : 'aspect-[16/9]'
                      }`}
                    >
                      <div className="absolute top-3.5 left-3.5 z-10 flex gap-1.5 flex-wrap">
                        <span className="px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-xs font-medium backdrop-blur-sm">
                          {project.category}
                        </span>
                        {project.version === 'Production' && (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-medium backdrop-blur-sm flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            Production
                          </span>
                        )}
                        {project.version === 'AIO Research' && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-600/90 text-white text-xs font-medium backdrop-blur-sm">
                            AIO Research
                          </span>
                        )}
                      </div>
                      <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-stone-900/75 text-stone-200 text-xs font-mono backdrop-blur-sm">
                        {project.year}
                      </span>
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={800}
                        height={500}
                        className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-display font-medium text-stone-900 dark:text-stone-100 mb-2.5">
                          {project.title}
                        </h3>

                        <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed mb-5">
                          {isHero || isSpotlight ? project.longDescription : project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full bg-surface-light dark:bg-surface-dark text-xs text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-4 border-t border-stone-200/80 dark:border-stone-800">
                        {project.demos &&
                          project.demos.map((demo) => (
                            <a
                              key={demo.href}
                              href={demo.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-primary-light/10 border border-primary/25 dark:border-primary-light/25 text-xs font-medium text-primary dark:text-primary-light hover:bg-primary/15 transition-colors"
                            >
                              <span className="material-icons text-sm">{demo.icon || 'open_in_new'}</span>
                              {demo.label}
                            </a>
                          ))}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                          >
                            <span className="material-icons text-sm">code</span>
                            GitHub
                          </a>
                        )}
                        {project.website && (
                          <a
                            href={project.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 hover:border-primary dark:hover:border-primary-light text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-primary dark:hover:text-primary-light transition-colors"
                          >
                            <span className="material-icons text-sm">
                              {project.website.includes('youtube.com') || project.website.includes('youtu.be')
                                ? 'play_circle'
                                : 'language'}
                            </span>
                            {project.website.includes('youtube.com') || project.website.includes('youtu.be')
                              ? 'YouTube'
                              : 'Website'}
                          </a>
                        )}
                        {project.liveApp && project.liveApp !== project.website && (
                          <a
                            href={project.liveApp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-medium transition-colors"
                          >
                            <span className="material-icons text-sm">open_in_new</span>
                            Live App
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-canvas-light dark:bg-canvas-dark border-t border-stone-200 dark:border-stone-800 transition-colors duration-300">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-medium text-stone-900 dark:text-stone-100 mb-5">
              Looking for an AI Engineer?
            </h2>
            <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed mb-9">
              I combine software engineering foundations, cloud architecture, and modern AI/ML to build and scale production systems.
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
      </main>

      <Footer />
    </>
  );
}
