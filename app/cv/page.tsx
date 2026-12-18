'use client';

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function CVPage() {
  const pdfUrl =
    'https://drive.google.com/file/d/15-0phEBouJbXynK5b2rSj95OtkmN-KpH/view?usp=sharing';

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
                AI Engineer · Deep Learning · MLOps · Cloud Systems
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-stone-400 mt-2.5">
                <a
                  href="https://github.com/AIVIETNAM-AIO-TruongHoangThong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary dark:hover:text-primary-light underline"
                >
                  github.com/AIVIETNAM-AIO-TruongHoangThong
                </a>
                <span>·</span>
                <span>(+84) 85 986 4079</span>
                <span>·</span>
                <a
                  href="mailto:contact@thongtruong.com"
                  className="hover:text-primary dark:hover:text-primary-light underline"
                >
                  contact@thongtruong.com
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
            {/* Professional Summary */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                AI Engineer with a strong foundation in Applied ML, Deep Learning, and MLOps. Specializes in building end-to-end production AI pipelines, Computer Vision, NLP/LLM applications, and resilient cloud architectures. Dual-degree graduate (B.S. Information Technology, B.A. Japanese Studies), fluent in English (IELTS 7.5) with JLPT N2 Japanese (certified 2020), and a proven track record of bridging technical depth with production-ready engineering.
              </p>
            </section>

            {/* Technical Skills */}
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Technical Skills
              </h2>
              <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-300">
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">AI &amp; Machine Learning:</strong> PyTorch, Scikit-learn, NumPy, Pandas, Deep Learning, Computer Vision, Natural Language Processing (NLP), RAG &amp; Vector Search, Traditional ML (Classification, Clustering, Regression).
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Cloud &amp; MLOps:</strong> AWS, Google Cloud Platform, Docker, Git, GitOps, DVC.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Backend &amp; APIs:</strong> Python (FastAPI, SQLAlchemy, SQLModel), Java, REST APIs, Celery/Dramatiq/arq, Redis, PHP (WordPress).
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Databases &amp; Storage:</strong> PostgreSQL, pgvector, MySQL, SQL Server.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Front-End Development:</strong> React.js, TypeScript, Next.js, Angular, Vite, HTML5/CSS3, Tailwind CSS.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Languages:</strong> English (IELTS 7.5 – Professional Working), Japanese (JLPT N2 Certified 2020 – Reading &amp; Basic Conversational).
                </li>
              </ul>
            </section>

            {/* Professional Experience */}
            <section className="space-y-6">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Professional Experience
              </h2>

              {/* Nexus Tech Global */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                    Co-Founder &amp; Technical Lead (Data &amp; AI){' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | Nexus Tech Global (Project: SiteBotic)
                    </span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    March 2025 – Present · Adelaide, Australia
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 italic">
                  SiteBotic is a production-grade RAG and semantic search platform that crawls organizational data, builds secure vector knowledge bases, and deploys embeddable AI agents.
                </p>
                <ul className="list-disc list-inside text-sm text-stone-600 dark:text-stone-300 space-y-1 pl-1">
                  <li>
                    <strong>Data Pipeline Architecture:</strong> Designed core vector search pipelines using PostgreSQL/pgvector for scalable semantic data retrieval.
                  </li>
                  <li>
                    <strong>Ingestion Optimization:</strong> Integrated Crawl4AI to parse website content, supporting JavaScript-rendered SPAs and resolving container memory crashes during heavy ingestion loads.
                  </li>
                  <li>
                    <strong>Backend Concurrency:</strong> Refactored Dramatiq background workers to use a single persistent AsyncIO event loop, resolving thread-safety and connection pool issues.
                  </li>
                  <li>
                    <strong>AI-Assisted Software Development:</strong> Utilized AI coding workflows to accelerate development, enforce coding standards, and mentor team members.
                  </li>
                  <li>
                    <strong>Application Security:</strong> Configured session-only cookie management to isolate user histories, resolving cross-session data leaks.
                  </li>
                </ul>
              </div>

              {/* PALTech */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                    Software Engineer{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">| PALTech</span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    February 2024 – Present · Ho Chi Minh City, Vietnam
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 italic">
                  PALTech operates high-throughput web platforms processing real-time transaction feeds and user activities.
                </p>
                <ul className="list-disc list-inside text-sm text-stone-600 dark:text-stone-300 space-y-1 pl-1">
                  <li>
                    <strong>Front-End Development:</strong> Developed and maintained user interface components using Angular, TypeScript, and modern styling practices.
                  </li>
                  <li>
                    <strong>Backend API Development:</strong> Built and updated web APIs using Java, implementing business logic and routing for transaction histories.
                  </li>
                  <li>
                    <strong>Database Optimization:</strong> Designed and optimized database queries and schemas using MySQL to improve data retrieval performance.
                  </li>
                  <li>
                    <strong>Team Collaboration:</strong> Partnered with DBAs and QA engineers to align frontend features with backend services in Agile sprints.
                  </li>
                </ul>
              </div>

              {/* BeSmartee */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                    Web Engineer{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">| BeSmartee</span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    April 2022 – January 2024 · Ho Chi Minh City, Vietnam
                  </span>
                </div>
                <ul className="list-disc list-inside text-sm text-stone-600 dark:text-stone-300 space-y-1 pl-1">
                  <li>
                    <strong>WordPress &amp; PHP Development:</strong> Built, customized, and maintained platform sub-pages and plugins using PHP and WordPress.
                  </li>
                  <li>
                    <strong>API &amp; DB Integrations:</strong> Integrated third-party APIs and managed schema migrations on MySQL databases.
                  </li>
                </ul>
              </div>

              {/* Freelance */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-base text-stone-900 dark:text-stone-100">
                    Freelance Web Developer (WordPress &amp; PHP){' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">| Self-Employed</span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    October 2020 – April 2022 · Ho Chi Minh City, Vietnam
                  </span>
                </div>
                <ul className="list-disc list-inside text-sm text-stone-600 dark:text-stone-300 space-y-1 pl-1">
                  <li>
                    <strong>Full-Stack Development:</strong> Developed and maintained custom WordPress sites for local clients writing custom PHP templates and styling.
                  </li>
                </ul>
              </div>
            </section>

            {/* Key Projects & Research */}
            <section className="space-y-6">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Key Projects &amp; Research
              </h2>

              {/* Player Style Clustering */}
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Player Style Clustering from Football Event Data{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026
                    </span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    ML &amp; Evaluation Engineer
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Engineered 29 per-90 behavioral and spatial features from 1,140 matches across Premier League, La Liga, and Serie A (StatsBomb Open Data). Benchmarked feature scaling methods, demonstrating RobustScaler superiority for skewed sports metrics. Modeled tactical player archetypes with K-Means (k=5), verified cluster boundary stability via KNN 5-fold CV (96.6% accuracy), conducted hierarchical role sub-clustering, and co-authored the technical LaTeX report.
                </p>
                <div className="flex flex-wrap gap-3 text-xs pt-1">
                  <a
                    href="/reports/interactive/all_players_clustering.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline font-medium"
                  >
                    Interactive Archetypes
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
                    GitHub Repo
                  </a>
                  <a
                    href="https://youtu.be/x0ZeIlDp7_4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    Demo Video
                  </a>
                </div>
              </div>

              {/* Multimodal Similarity */}
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Multimodal Similarity Matching for Images &amp; Texts{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | AI VIET NAM – AIO 2026
                    </span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">Team Leader</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Implemented and benchmarked image–text similarity matching approaches, including baseline ResNet50, Least-Squares linear projection (W), and CLIP contrastive embeddings.
                </p>
                <div className="flex flex-wrap gap-3 text-xs pt-1">
                  <a
                    href="https://gist.github.com/AIVIETNAM-AIO-TruongHoangThong/02732ffb5dcfbdb1841a8243b4ee11f8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    Gist Link
                  </a>
                  <a
                    href="https://www.youtube.com/watch?v=CljX-IhiE7w"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    Demo Video
                  </a>
                  <a
                    href="https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                  >
                    Verified Certificate
                  </a>
                </div>
              </div>

              {/* SiteBotic */}
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    SiteBotic – AI-Powered Chatbot Platform{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      |{' '}
                      <a
                        href="https://app.sitebotic.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-primary dark:text-primary-light"
                      >
                        app.sitebotic.com
                      </a>
                    </span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">Lead AI Engineer</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Built a production-grade RAG platform featuring automated website crawling, vector search knowledge bases, and embeddable AI widgets.
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  <strong>Tech Stack:</strong> Python, FastAPI, pgvector, PostgreSQL, Dramatiq, Redis, Crawl4AI, React, Docker.
                </p>
              </div>

              {/* Customer 360 */}
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    Customer 360 Risk Scoring System{' '}
                    <span className="font-normal text-stone-500 dark:text-stone-400">
                      | Capstone Project
                    </span>
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">Lead Developer</span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  Designed and built an end-to-end data pipeline to ingest, clean, and model user transaction data into a risk analytics warehouse.
                </p>
                <a
                  href="https://github.com/23210287thongtruong/customer360-risk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary dark:text-primary-light underline inline-block"
                >
                  GitHub Link
                </a>
              </div>
            </section>

            {/* Education & Certifications */}
            <section className="space-y-4">
              <h2 className="text-xs font-semibold text-primary dark:text-primary-light tracking-widest uppercase border-b border-stone-200 dark:border-stone-800 pb-2">
                Education &amp; Certifications
              </h2>
              <ul className="space-y-3.5 text-sm text-stone-600 dark:text-stone-300">
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">
                    AWS Certified Solutions Architect – Associate
                  </strong>{' '}
                  | Amazon Web Services (AWS)
                  <br />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Issued Dec 16, 2026 – Expires Dec 16, 2029 · Validation Code:{' '}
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
                  </span>
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">
                    Google Cloud Data Engineer Specialization
                  </strong>{' '}
                  | Google Cloud (Coursera)
                  <br />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    <a
                      href="https://www.coursera.org/account/accomplishments/specialization/LYM33YOBPSG0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary dark:text-primary-light font-medium underline"
                    >
                      Verify Credential
                    </a>
                  </span>
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">AIO 2026 AI Program</strong>{' '}
                  | AI VIET NAM (
                  <a
                    href="https://aivietnam.edu.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary dark:text-primary-light underline"
                  >
                    aivietnam.edu.vn
                  </a>
                  )
                  <br />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    June 2026 – Present · Verified Certificates:{' '}
                    <a
                      href="https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                    >
                      Module 01
                    </a>
                    ,{' '}
                    <a
                      href="https://lms.aivietnam.edu.vn/verification/accomplishments/79530055"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 dark:text-emerald-400 font-medium underline"
                    >
                      Module 02
                    </a>
                  </span>
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">
                    Bachelor of Information Technology
                  </strong>{' '}
                  | University of Information Technology (VNU-HCM)
                  <br />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Graduated with &ldquo;Very Good&rdquo; classification (2026) · GPA: 3.5 / 4.0
                  </span>
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">
                    Bachelor of Arts in Japanese Studies
                  </strong>{' '}
                  | University of Social Sciences and Humanities (VNU-HCM)
                  <br />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Graduated in 2020 · GPA: 3.0 / 4.0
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
