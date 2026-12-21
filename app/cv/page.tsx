'use client';

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function CVPage() {
  const pdfUrl =
    'https://drive.google.com/file/d/1OqPdiWRu-0KBhTfCjxQgWYCzcb8aTyA5/view?usp=sharing';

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
                Software Engineer · Cloud, Data &amp; Applied AI Systems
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
                Software engineer with 5+ years of experience building high-concurrency real-time platforms, FinTech API integrations, and cloud-native AI systems. Grounded in Python, Node.js, Java, TypeScript, relational/NoSQL databases, networking, and OAuth 2.1 security, with a practical focus on architecture trade-offs, cost-aware AWS design, and cross-functional delivery.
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
                    <strong className="text-stone-900 dark:text-stone-100">Zero-to-One AI SaaS:</strong> Co-founded and launched{' '}
                    <a
                      href="https://app.sitebotic.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-stone-900 dark:text-stone-100 underline decoration-stone-300 dark:decoration-stone-600 hover:text-primary dark:hover:text-primary-light"
                    >
                      SiteBotic
                    </a>
                    , a multi-tenant enterprise RAG platform enabling organizations to index web domains and deploy custom conversational AI agents via an embeddable SDK.
                  </li>
                  <li>
                    <strong className="text-stone-900 dark:text-stone-100">Security &amp; Architecture Trade-Offs:</strong> Engineered OAuth 2.1 (PKCE) multi-tenant session isolation and asynchronous ingestion workflows; led cloud vs. VPS cost-benefit evaluations for lean operations.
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
              <dl className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-x-6 gap-y-2.5 text-sm">
                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Cloud &amp; Infrastructure
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  AWS (Lambda, Aurora Serverless v2, SQS, DynamoDB, S3, CloudFront, ECR, VPC, IAM, SSM, CloudWatch), Terraform, Docker, GitHub Actions
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Languages &amp; Frameworks
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  Python (FastAPI), Node.js, TypeScript, JavaScript (ES6+), Java (Spring Boot), Angular (v21+), React, Next.js, RxJS, SQL
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Databases &amp; APIs
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  PostgreSQL (pgvector), MySQL, MongoDB, Redis, REST APIs, GraphQL, WebSockets (STOMP), WebRTC
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Data &amp; Applied AI
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  PySpark, Apache Iceberg, Apache Airflow, Parquet, RAG architectures, AI Agents, PyTorch, Scikit-learn, XGBoost, LightGBM, CLIP
                </dd>

                <dt className="font-semibold text-stone-900 dark:text-stone-100">
                  Security &amp; Systems
                </dt>
                <dd className="text-stone-600 dark:text-stone-300">
                  OAuth 2.1 (PKCE), multi-tenant isolation, SSRF protection, HTTP/networking fundamentals, Linux
                </dd>
              </dl>
            </section>

            {/* Selected Projects & Applied AI Research */}
            <section className="space-y-6">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Selected Projects &amp; Applied AI Research
              </h2>

              {/* SiteBotic */}
              <div className="space-y-1.5 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    SiteBotic — AWS-Native Serverless RAG Platform
                  </h3>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2025 – Present
                  </span>
                </div>
                <p className="text-xs font-medium italic text-primary dark:text-primary-light">
                  Architect &amp; Lead Engineer
                </p>
                <ul className="list-disc list-outside ml-5 text-xs text-stone-600 dark:text-stone-300 space-y-1.5 leading-relaxed pt-0.5">
                  <li>
                    Re-architecting the multi-tenant RAG platform onto a scale-to-zero AWS serverless stack via Terraform: 6 ARM64 Lambda functions (FastAPI with Lambda Web Adapter + SQS-decoupled discovery, tiered fast-HTTP/Chromium crawlers, and embedder workers), Aurora Serverless v2 (PostgreSQL 16 +{' '}
                    <code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">pgvector</code>
                    ), and DynamoDB (state, SHA-256 content deduplication, and leases replacing Redis).
                  </li>
                  <li>
                    Fronted by S3 + CloudFront (OAC) for the Admin UI, embeddable widget, and{' '}
                    <code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">X-Origin-Verify</code>
                    -protected API, with least-privilege IAM, SSRF guardrails, SSM Parameter Store secrets, and CloudWatch alarms (targeting ~$0.50–$1/mo idle).
                  </li>
                </ul>
                <div className="pt-0.5 text-xs">
                  <a
                    href="https://app.sitebotic.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    app.sitebotic.com
                  </a>
                </div>
              </div>

              {/* E-Commerce Telemetry Lakehouse */}
              <div className="space-y-1.5 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    E-Commerce Telemetry Open Data Lakehouse{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2026
                  </span>
                </div>
                <p className="text-xs font-medium italic text-primary dark:text-primary-light">
                  Solo Engineer
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Built a self-hosted open data lakehouse (PySpark, Apache Iceberg V2, MinIO S3A, Docker Compose) ingesting 410M+ real-world clickstream events (&gt;55 GB raw CSV) with schema-enforced parsing, a Snappy Parquet Dead Letter Queue for malformed records, and daily hidden partitioning (~88% storage reduction).
                </p>
                <div className="pt-0.5 text-xs">
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/ecommerce-telemetry-lakehouse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    GitHub Repo
                  </a>
                </div>
              </div>

              {/* Player Style Clustering */}
              <div className="space-y-1.5 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Player Style Clustering from Football Event Data{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2026
                  </span>
                </div>
                <p className="text-xs font-medium italic text-primary dark:text-primary-light">
                  ML &amp; Evaluation Engineer · 3rd Place, Conquer 02
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Engineered 29 per-90 features from 1,140 matches (1,016 players, StatsBomb Open Data), benchmarked scaling (
                  <code className="font-mono text-[11px] bg-stone-100 dark:bg-stone-800 px-1 rounded">RobustScaler</code>
                  ), modeled tactical archetypes with K-Means and hierarchical forward sub-clustering, verified stability via 5-fold KNN CV, and co-authored the technical report.
                </p>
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
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://youtu.be/x0ZeIlDp7_4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    Demo
                  </a>
                </div>
              </div>

              {/* Multimodal Similarity */}
              <div className="space-y-1.5 pb-5 border-b border-stone-100 dark:border-stone-800/80">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Multimodal Image–Text Similarity Matching{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2026
                  </span>
                </div>
                <p className="text-xs font-medium italic text-primary dark:text-primary-light">
                  Team Leader
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Led a 5-member team benchmarking three image–text retrieval approaches on Flickr8k (ResNet50 + TF-IDF baseline, Ridge-regularized Least-Squares projection, and OpenAI CLIP), including ablation and error analysis on negation and spatial reasoning.
                </p>
                <div className="flex flex-wrap gap-3 text-xs pt-0.5">
                  <a
                    href="https://github.com/AIVIETNAM-AIO-TruongHoangThong/AIO2026-Conquer-Module-01"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://youtu.be/CljX-IhiE7w"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    Demo
                  </a>
                </div>
              </div>

              {/* Time-Series Forecasting */}
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Time-Series Sales Forecasting &amp; Demand Prediction{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2026
                  </span>
                </div>
                <p className="text-xs font-medium italic text-primary dark:text-primary-light">
                  Applied ML Pipeline
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  Built a leak-free 28-day demand forecasting pipeline using tree-based ensembles (XGBoost, LightGBM, Random Forest), 12-fold rolling-origin cross-validation, Optuna tuning, quantile intervals, and TreeSHAP explainability.
                </p>
              </div>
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
                      · GPA: 3.5/4.0{' '}
                      <em className="text-stone-500 dark:text-stone-400">
                        (completed alongside full-time work)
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
                      </strong>
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2016 – Jan 2020
                  </span>
                </div>
              </div>
            </section>

            {/* Certifications */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Certifications
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <strong className="text-stone-900 dark:text-stone-100">
                      AWS Certified Solutions Architect – Associate
                    </strong>
                    <span className="text-xs text-stone-500 dark:text-stone-400">
                      ·{' '}
                      <a
                        href="https://aws.amazon.com/verification"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary dark:text-primary-light font-medium underline"
                      >
                        Verify
                      </a>
                    </span>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Dec 2026 – Dec 2029
                  </span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <strong className="text-stone-900 dark:text-stone-100">
                      AI VIET NAM – AIO 2026
                    </strong>
                    <span className="text-xs text-stone-500 dark:text-stone-400">
                      ·{' '}
                      <a
                        href="https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary dark:text-primary-light font-medium underline"
                      >
                        Module 01
                      </a>{' '}
                      ·{' '}
                      <a
                        href="https://lms.aivietnam.edu.vn/verification/accomplishments/79530055"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary dark:text-primary-light font-medium underline"
                      >
                        Module 02
                      </a>
                    </span>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2026
                  </span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <strong className="text-stone-900 dark:text-stone-100">
                    IELTS Academic 7.5
                  </strong>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    Oct 2026
                  </span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <strong className="text-stone-900 dark:text-stone-100">
                    JLPT N2
                  </strong>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400 shrink-0">
                    2020
                  </span>
                </li>
              </ul>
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
