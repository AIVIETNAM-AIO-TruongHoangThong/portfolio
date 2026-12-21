'use client';

import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function CVPage() {
  const pdfUrl =
    'https://drive.google.com/file/d/1033x5fGBokA9kwlq2C2r1H6WIJnezTT-/view?usp=sharing';

  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark flex flex-col justify-between transition-colors duration-300">
      <Navigation />

      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Download Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-stone-200 dark:border-stone-800 pb-8 mb-10">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-medium text-stone-900 dark:text-stone-100">
                Truong Hoang Thong
              </h1>
              <p className="text-primary dark:text-primary-light text-sm font-medium mt-1.5">
                Software Engineer · AWS Certified Solutions Architect – Associate (SAA-C03) · Cloud, Data &amp; Applied AI Systems
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-stone-400 mt-2.5">
                <a
                  href="mailto:contact@thongtruong.com"
                  className="hover:text-primary dark:hover:text-primary-light underline"
                >
                  contact@thongtruong.com
                </a>
                <span>·</span>
                <span>(+84) 85 986 4079</span>
                <span>·</span>
                <span>Ho Chi Minh City, Vietnam</span>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-stone-400 mt-1">
                <a
                  href="https://linkedin.com/in/thongtr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary dark:hover:text-primary-light underline"
                >
                  linkedin.com/in/thongtr
                </a>
                <span>·</span>
                <a
                  href="https://github.com/AIVIETNAM-AIO-TruongHoangThong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary dark:hover:text-primary-light underline"
                >
                  github.com/AIVIETNAM-AIO-TruongHoangThong
                </a>
                <span>·</span>
                <a
                  href="https://thongtruong.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary dark:hover:text-primary-light underline"
                >
                  thongtruong.com
                </a>
              </div>
            </div>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-medium text-sm shadow-sm transition-colors shrink-0"
            >
              <span className="material-icons text-base">download</span>
              <span>Download PDF Resume</span>
            </a>
          </div>

          {/* CV Content Sheet */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl border border-stone-200 dark:border-stone-800 p-8 sm:p-12 shadow-sm space-y-10 text-stone-800 dark:text-stone-200">
            {/* Summary */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Summary
              </h2>
              <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                <strong className="text-stone-900 dark:text-stone-100">
                  AWS Certified Solutions Architect – Associate
                </strong>{' '}
                and software engineer with 5+ years of experience building high-concurrency real-time platforms, FinTech API integrations, and a multi-tenant AI SaaS product from zero to launch. Grounded in Python, Node.js, Java, TypeScript, relational/NoSQL databases, networking, and OAuth 2.1 security, complemented by distributed data lakehouse engineering and applied ML/AI research through{' '}
                <strong className="text-stone-900 dark:text-stone-100">
                  AI VIET NAM (AIO 2026 — 3rd Place, Conquer 02)
                </strong>
                . Bilingual in Vietnamese and English, focused on designing scalable, secure, and cost-effective architectures on AWS.
              </p>
            </section>

            {/* Professional Experience */}
            <section className="space-y-6">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Professional Experience
              </h2>

              {/* PALTech */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                      PALTech Co., Ltd{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        — Ho Chi Minh City, Vietnam
                      </span>
                    </h3>
                    <p className="text-sm font-medium italic text-primary dark:text-primary-light mt-0.5">
                      Software Engineer — Real-Time Distributed Platforms
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Feb 2024 – Present
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-sm text-stone-600 dark:text-stone-300 space-y-1.5">
                  <li>
                    <strong className="text-stone-900 dark:text-stone-100">High-Concurrency Delivery:</strong> Architect and optimize real-time trading, live match radar, and WebRTC streaming modules over WebSockets (STOMP) and reactive RxJS pipelines, eliminating latency bottlenecks and race conditions under peak live traffic.
                  </li>
                  <li>
                    <strong className="text-stone-900 dark:text-stone-100">Stakeholder Alignment &amp; Reliability:</strong> Partner with Product, QA, DevOps, and business stakeholders in Agile sprints to bridge technical constraints with delivery roadmaps while optimizing Java (Spring Boot), Node.js, GraphQL, and MySQL query performance and upgrading core modules to Angular (v21+).
                  </li>
                </ul>
              </div>

              {/* Nexus Tech Global */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                      Nexus Tech Global{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        — Adelaide, Australia (Remote)
                      </span>
                    </h3>
                    <p className="text-sm font-medium italic text-primary dark:text-primary-light mt-0.5">
                      Co-Founder &amp; Technical Lead — AI &amp; Solutions Architecture
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Mar 2025 – Nov 2026
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-sm text-stone-600 dark:text-stone-300 space-y-1.5">
                  <li>
                    <strong className="text-stone-900 dark:text-stone-100">Zero-to-One AI SaaS:</strong> Architected and launched{' '}
                    <a
                      href="https://app.sitebotic.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-stone-900 dark:text-stone-100 underline decoration-stone-300 dark:decoration-stone-600 hover:text-primary dark:hover:text-primary-light"
                    >
                      SiteBotic
                    </a>
                    , a multi-tenant enterprise RAG platform (PostgreSQL/pgvector, FastAPI, Crawl4AI), enabling organizations to index web domains and deploy custom conversational AI agents via an embeddable SDK.
                  </li>
                  <li>
                    <strong className="text-stone-900 dark:text-stone-100">Architecture Trade-Offs &amp; Security:</strong> Engineered resilient asynchronous ingestion (Dramatiq + persistent AsyncIO) and OAuth 2.1 (PKCE) multi-tenant session isolation; led cloud vs. VPS cost-benefit evaluations for lean production operations.
                  </li>
                </ul>
              </div>

              {/* BeSmartee */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                      BeSmartee{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        — US-Based FinTech Client
                      </span>
                    </h3>
                    <p className="text-sm font-medium italic text-primary dark:text-primary-light mt-0.5">
                      Software Engineer
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Apr 2022 – Jan 2024
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-sm text-stone-600 dark:text-stone-300 space-y-1.5">
                  <li>
                    <strong className="text-stone-900 dark:text-stone-100">Enterprise FinTech Integrations:</strong> Delivered compliant digital mortgage origination workflows, third-party financial REST API integrations, asynchronous document pipelines, MySQL query updates/migrations, and multi-step validation across international engineering teams.
                  </li>
                </ul>
              </div>

              {/* WAM Agency */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                      WAM Agency &amp; Independent Consulting{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        — Ho Chi Minh City, Vietnam
                      </span>
                    </h3>
                    <p className="text-sm font-medium italic text-primary dark:text-primary-light mt-0.5">
                      Software Developer
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Oct 2020 – Apr 2022
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-sm text-stone-600 dark:text-stone-300 space-y-1.5">
                  <li>
                    Delivered custom end-to-end web platforms, REST APIs (including WordPress REST API integrations), relational/NoSQL database architectures, and technical SEO audits for commercial clients.
                  </li>
                </ul>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Technical Skills
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-x-6 gap-y-2.5 text-sm">
                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Cloud &amp; DevOps
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  AWS (EC2, IAM, S3, CloudFront, ALB, ECS/ECR, Fargate, DynamoDB, ElastiCache Redis, SageMaker), Docker, Docker Compose, Dokploy, GitHub Actions (CI/CD)
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Data Engineering
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  PySpark, Apache Iceberg (V2), Apache Airflow, MinIO (S3A), Parquet/Snappy, dbt/Trino (foundations), Dead Letter Queue (DLQ) pipelines, Metabase BI
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Languages
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  Python (FastAPI), Node.js, TypeScript, JavaScript (ES6+), Java (Spring Boot), SQL
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Databases &amp; APIs
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  PostgreSQL (pgvector), MySQL, MongoDB, Redis, REST APIs, GraphQL, WebSockets (STOMP), WebRTC
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Security, Networking &amp; OS
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  OAuth 2.1 (PKCE), multi-tenant session isolation, HTTP/networking fundamentals, Linux
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Frontend &amp; AI/ML
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  Angular (v21+), React, Next.js, RxJS, RAG architectures, AI Agents, Crawl4AI, Dramatiq, AsyncIO, PyTorch, Scikit-learn (K-Means, KNN, PCA, RobustScaler), XGBoost, LightGBM, Optuna, TreeSHAP, NumPy, ResNet50, CLIP
                </dd>
              </dl>
            </section>

            {/* Applied AI Research & Data Engineering Projects */}
            <section className="space-y-6">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Applied AI Research &amp; Data Engineering Projects
              </h2>

              {/* E-Commerce Telemetry Lakehouse */}
              <div className="space-y-2 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    E-Commerce Telemetry Open Data Lakehouse{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026 (Slot 4 DE)
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-primary dark:text-primary-light shrink-0">
                    Solo Engineer · 2026
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-xs text-stone-600 dark:text-stone-300 space-y-1.5 leading-relaxed">
                  <li>
                    Architected an open lakehouse on self-hosted VPS (Dokploy, Docker Compose, MinIO S3A,{' '}
                    <strong className="text-stone-900 dark:text-stone-100">PySpark 3.5.1</strong>,{' '}
                    <strong className="text-stone-900 dark:text-stone-100">Apache Iceberg 1.11.0 V2</strong>) ingesting{' '}
                    <strong className="text-stone-900 dark:text-stone-100">&gt;410M real-world REES46 clickstream events</strong> (7 months, &gt;55 GB raw CSV). Built a 16-stream HTTP Range downloader with resume and GZIP CRC verification (~15 MB/s,{' '}
                    <strong className="text-stone-900 dark:text-stone-100">30× speedup</strong>).
                  </li>
                  <li>
                    Implemented schema-enforced <code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">PERMISSIVE</code> ingestion isolating malformed rows to a Snappy Parquet{' '}
                    <strong className="text-stone-900 dark:text-stone-100">Dead Letter Queue</strong> while committing ACID Bronze Iceberg V2 partitions (<code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">days(event_timestamp)</code>): compressed{' '}
                    <strong className="text-stone-900 dark:text-stone-100">109.95M rows (14.68 GB CSV) to 1.818 GiB (~88% reduction)</strong>, then full 7 months to{' '}
                    <strong className="text-stone-900 dark:text-stone-100">7.7 GiB / 173 objects</strong>. Silver/Gold (<code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">dbt-trino</code>) and ML layers scaffolded; Bronze scale praised by cohort reviewers.
                  </li>
                </ul>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs pt-0.5 text-stone-500 dark:text-stone-400">
                  <span>
                    <strong className="text-stone-800 dark:text-stone-200">Stack:</strong> PySpark, Apache Iceberg V2, MinIO S3A, Docker Compose, Dokploy, Parquet/Snappy
                  </span>
                  <span>·</span>
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/ecommerce-telemetry-lakehouse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    GitHub Repo
                  </a>
                </div>
              </div>

              {/* Player Style Clustering */}
              <div className="space-y-2 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                      Player Style Clustering (Football Data){' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        | AIO 2026 (Module 02)
                      </span>
                    </h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 dark:bg-primary-light/15 text-primary dark:text-primary-light text-[11px] font-semibold">
                      3rd Place · 78.9/100
                    </span>
                  </div>
                  <span className="text-xs font-medium text-primary dark:text-primary-light shrink-0">
                    ML &amp; Evaluation Engineer · 2026
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-xs text-stone-600 dark:text-stone-300 space-y-1.5 leading-relaxed">
                  <li>
                    Placed <strong className="text-stone-900 dark:text-stone-100">3rd cohort-wide (Track Study Abroad)</strong> with Team <em>Cựu UIT-VNU</em> (29-page LaTeX paper). Engineered 29 per-90 features from{' '}
                    <strong className="text-stone-900 dark:text-stone-100">1,140 matches</strong> (StatsBomb Open Data), profiling{' '}
                    <strong className="text-stone-900 dark:text-stone-100">1,016 players</strong> (≥900 mins) across Unscaled, StandardScaler, and{' '}
                    <strong className="text-stone-900 dark:text-stone-100">RobustScaler</strong> pipelines.
                  </li>
                  <li>
                    Validated <strong className="text-stone-900 dark:text-stone-100">K-Means (k=5)</strong> via Elbow WCSS, Silhouette, Gap Statistic,{' '}
                    <strong className="text-stone-900 dark:text-stone-100">ARI (0.930)</strong>, Purity (69.7%), NMI (0.546), and{' '}
                    <strong className="text-stone-900 dark:text-stone-100">KNN 5-fold CV (96.6% ± 0.8%)</strong>. Identified the &ldquo;Superstar Outlier Effect&rdquo; at k=4 in forward sub-clustering and refined to k=3 tactical roles (Poachers, Target Men, Deep-Lying Forwards).
                  </li>
                </ul>
                <div className="flex flex-wrap gap-3 text-xs pt-0.5">
                  <a
                    href="/reports/interactive/all_players_clustering.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    Archetypes Map
                  </a>
                  <a
                    href="/reports/interactive/forwards_clustering.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    Forwards Sub-Clusters
                  </a>
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/player-style-clustering"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://youtu.be/x0ZeIlDp7_4?si=E1WIphH9Dhoj2Hv7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    Demo Video (EN)
                  </a>
                  <a
                    href="https://lms.aivietnam.edu.vn/verification/accomplishments/79530055"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                  >
                    Cert #79530055
                  </a>
                </div>
              </div>

              {/* Multimodal Similarity */}
              <div className="space-y-2 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                      Multimodal Image–Text Similarity Matching{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        | AIO 2026 (Module 01)
                      </span>
                    </h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 dark:bg-primary-light/15 text-primary dark:text-primary-light text-[11px] font-semibold">
                      Passed Conquer 01
                    </span>
                  </div>
                  <span className="text-xs font-medium text-primary dark:text-primary-light shrink-0">
                    Team Leader · 2026
                  </span>
                </div>
                <ul className="list-disc list-outside ml-5 text-xs text-stone-600 dark:text-stone-300 space-y-1.5 leading-relaxed">
                  <li>
                    Led <em>White Paper</em> (5 members, 14-page LaTeX report) benchmarking 3 model generations on{' '}
                    <strong className="text-stone-900 dark:text-stone-100">Flickr8k</strong> (6,000 train / 1,000 test):{' '}
                    <strong className="text-stone-900 dark:text-stone-100">ResNet50 + TF-IDF</strong> baseline,{' '}
                    <strong className="text-stone-900 dark:text-stone-100">Ridge-regularized Least-Squares projection</strong>, and OpenAI{' '}
                    <strong className="text-stone-900 dark:text-stone-100">CLIP</strong> (<code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">clip-vit-base-patch32</code>).
                  </li>
                  <li>
                    Evaluated <strong className="text-stone-900 dark:text-stone-100">Recall@1, Recall@5, and MRR</strong> across Positive, Random Negative, and Hard Negative scenarios; ran TF-IDF vocabulary ablation and error analysis surfacing CLIP&apos;s &ldquo;semantic shortcut&rdquo; weakness on negation and spatial relations.
                  </li>
                </ul>
                <div className="flex flex-wrap gap-3 text-xs pt-0.5">
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/AIO2026-Conquer-Module-01"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://gist.github.com/AIVIETNAM-AIO-TruongHoangThong/02732ffb5dcfbdb1841a8243b4ee11f8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    Gist
                  </a>
                  <a
                    href="https://youtu.be/CljX-IhiE7w?si=uHN2V9gE0qrgKE52"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    Demo Video (EN)
                  </a>
                  <a
                    href="https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                  >
                    Cert #78243493
                  </a>
                </div>
              </div>

              {/* Time-Series Forecasting */}
              <div className="space-y-1.5 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Time-Series Sales Forecasting &amp; Demand Prediction{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026 (Module 03)
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-primary dark:text-primary-light shrink-0">
                    Applied ML Pipeline · 2026
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Built a leak-free forecasting pipeline (<strong className="text-stone-900 dark:text-stone-100">horizon H = 28 days</strong>) with 62 lag/rolling, Fourier cyclical, and holiday features;{' '}
                  <strong className="text-stone-900 dark:text-stone-100">12-fold Rolling-Origin CV</strong> with Diebold-Mariano testing;{' '}
                  <strong className="text-stone-900 dark:text-stone-100">Optuna</strong> Bayesian HPO; 4-model weighted ensemble + Quantile Regression (Q10–Q90) achieving{' '}
                  <strong className="text-stone-900 dark:text-stone-100">Test WAPE = 0.2031, R² = 0.6461</strong> (
                  <strong className="text-stone-900 dark:text-stone-100">84.4% improvement</strong> over Holt-Winters); and{' '}
                  <strong className="text-stone-900 dark:text-stone-100">TreeSHAP</strong> explainability.
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  <strong className="text-stone-800 dark:text-stone-200">Stack:</strong> XGBoost, LightGBM, Random Forest, Optuna, TreeSHAP, Quantile Regression
                </p>
              </div>

              {/* SiteBotic */}
              <div className="space-y-1.5 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    SiteBotic – Multi-Tenant Enterprise RAG Platform{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | Production SaaS
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-primary dark:text-primary-light shrink-0">
                    Co-Founder &amp; Lead Engineer · 2025 – 2026
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Production RAG platform with Crawl4AI web extraction, PostgreSQL/pgvector semantic search, Dramatiq/Redis async workers, OAuth 2.1 (PKCE) tenant session isolation, and embeddable AI chat widgets.
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                  <span>
                    <strong className="text-stone-800 dark:text-stone-200">Stack:</strong> FastAPI, PostgreSQL (pgvector), Dramatiq, Redis, AsyncIO, Crawl4AI, React, TypeScript, Docker
                  </span>
                  <span>·</span>
                  <a
                    href="https://app.sitebotic.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    app.sitebotic.com
                  </a>
                </div>
              </div>

              {/* Customer 360 */}
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Customer 360 Risk Scoring System{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | UIT Capstone Project
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-primary dark:text-primary-light shrink-0">
                    Lead Developer · 2025
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  End-to-end ETL and data warehouse pipeline ingesting and modeling transaction data for risk analytics dashboards.
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                  <span>
                    <strong className="text-stone-800 dark:text-stone-200">Stack:</strong> Apache Spark (PySpark), Apache Airflow, PostgreSQL Data Warehouse, Metabase BI
                  </span>
                  <span>·</span>
                  <a
                    href="https://github.com/23210287thongtruong/customer360-risk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    GitHub Repo
                  </a>
                </div>
              </div>
            </section>

            {/* Community Contributions & Research Habits */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Community Contributions &amp; Research Habits
              </h2>
              <ul className="list-disc list-outside ml-5 text-xs text-stone-600 dark:text-stone-300 space-y-1.5 leading-relaxed">
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Curriculum Contribution (AI VIET NAM):</strong> Proposed incorporating{' '}
                  <strong className="text-stone-900 dark:text-stone-100">Snowflake Iceberg Tables</strong> vs. Native Tables architecture trade-offs (S3 storage cost &amp; lock-in avoidance vs. compute credits &amp; feature maturity) into the <em>Data Warehousing with Snowflake</em> reading; accepted by Dr. Dinh Quang Vinh for the v2 curriculum update.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Technical Study Note:</strong> Authored a cohort guide analyzing 14.68 GB CSV → 1.818 GiB Parquet/Iceberg V2 compression benchmarks, column projection/predicate pushdown, and LSM-Tree Merge-on-Read vs. Copy-on-Write update trade-offs.
                </li>
              </ul>
            </section>

            {/* Education */}
            <section className="space-y-4">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Education
              </h2>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                      University of Information Technology (UIT), VNU-HCM
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                      <strong className="text-stone-900 dark:text-stone-100">
                        B.S. in Information Technology
                      </strong>{' '}
                      · GPA: 3.5/4.0 (Very Good){' '}
                      <em className="text-stone-500 dark:text-stone-400">
                        · completed alongside full-time work
                      </em>
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2023 – Mar 2026
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                      University of Social Sciences and Humanities (USSH), VNU-HCM
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                      <strong className="text-stone-900 dark:text-stone-100">
                        B.A. in Japanese Studies
                      </strong>{' '}
                      · GPA: 3.0/4.0
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2016 – Jan 2020
                  </span>
                </div>
              </div>
            </section>

            {/* Certifications & Programs */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Certifications &amp; Programs
              </h2>
              <ul className="space-y-3 text-sm">
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">
                      AWS Certified Solutions Architect – Associate (SAA-C03)
                    </strong>
                    <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      Validation Code:{' '}
                      <code className="font-mono text-stone-700 dark:text-stone-300">
                        d01693cef25c4023a988848f29cfa862
                      </code>{' '}
                      ·{' '}
                      <a
                        href="https://aws.amazon.com/verification"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary dark:text-primary-light font-medium underline"
                      >
                        Verify on AWS
                      </a>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Dec 2026 – Dec 2029
                  </span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">
                      AI VIET NAM – AIO 2026 (All-in-One AI/ML Program)
                    </strong>
                    <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      3rd Place Conquer 02 (78.9/100) ·{' '}
                      <a
                        href="https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                      >
                        Module 01 (#78243493)
                      </a>{' '}
                      ·{' '}
                      <a
                        href="https://lms.aivietnam.edu.vn/verification/accomplishments/79530055"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                      >
                        Module 02 (#79530055)
                      </a>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2026
                  </span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">
                      Google Cloud Data Engineer Specialization
                    </strong>
                    <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      Google Cloud · Coursera ·{' '}
                      <a
                        href="https://www.coursera.org/account/accomplishments/specialization/LYM33YOBPSG0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary dark:text-primary-light font-medium underline"
                      >
                        Verify Credential
                      </a>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Coursera
                  </span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">
                      Java Programming Fundamentals Specialization
                    </strong>
                    <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      Duke University · Coursera ·{' '}
                      <a
                        href="https://www.coursera.org/account/accomplishments/specialization/FHEWGD14O2HV"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary dark:text-primary-light font-medium underline"
                      >
                        Verify Credential
                      </a>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Coursera
                  </span>
                </li>
                <li className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-stone-900 dark:text-stone-100">
                      <strong>IELTS Academic 7.5</strong>{' '}
                      <span className="text-xs text-stone-500 dark:text-stone-400">(R: 8.5, L: 8.0)</span>
                    </span>
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                      Oct 2026
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-stone-900 dark:text-stone-100">
                      <strong>JLPT N2</strong>{' '}
                      <span className="text-xs text-stone-500 dark:text-stone-400">(Japanese)</span>
                    </span>
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                      2020
                    </span>
                  </div>
                </li>
              </ul>
            </section>

            {/* Languages & Portfolio */}
            <section className="space-y-2">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Languages &amp; Portfolio
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                <strong className="text-stone-900 dark:text-stone-100">Vietnamese:</strong> Native ·{' '}
                <strong className="text-stone-900 dark:text-stone-100">English:</strong> Professional Working Proficiency (IELTS 7.5) ·{' '}
                <strong className="text-stone-900 dark:text-stone-100">Japanese:</strong> Business Reading &amp; Communication (JLPT N2)
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                <strong className="text-stone-800 dark:text-stone-200">Writing &amp; Portfolio:</strong>{' '}
                <Link
                  href="/blog"
                  className="text-primary dark:text-primary-light underline"
                >
                  thongtruong.com/blog
                </Link>{' '}
                ·{' '}
                <Link
                  href="/projects"
                  className="text-primary dark:text-primary-light underline"
                >
                  thongtruong.com/projects
                </Link>{' '}
                ·{' '}
                <Link
                  href="/cv"
                  className="text-primary dark:text-primary-light underline"
                >
                  thongtruong.com/cv
                </Link>
              </p>
            </section>
          </div>

          {/* Bottom Download Bar */}
          <div className="mt-10 text-center">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-medium text-sm shadow-sm transition-colors"
            >
              <span className="material-icons text-lg">download</span>
              <span>Download Official PDF Resume</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
