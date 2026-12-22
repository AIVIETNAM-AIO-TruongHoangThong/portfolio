'use client';

import { useEffect, useState } from 'react';

type PhaseFilter = 'all' | 'A' | 'B';

interface ArchitectureStep {
  id: number;
  phase: 'A' | 'B';
  phaseLabel: string;
  color: string;
  title: string;
  short: string;
  desc: string;
  components: string[];
  nodes: string[];
  metric: string;
}

const STEPS: ArchitectureStep[] = [
  {
    id: 1,
    phase: 'A',
    phaseLabel: 'Phase A · URL Discovery',
    color: '#8C4FFF',
    title: 'Admin submits a domain and triggers Discover',
    short: 'Submit domain',
    desc: 'From the React Admin UI (hosted on S3 + CloudFront), an admin enters a target site (for example fastapi.tiangolo.com) and clicks Discover. The HTTPS request passes through CloudFront API (CachingDisabled + X-Origin-Verify secret header) to the FastAPI Lambda running inside the private subnet via AWS Lambda Web Adapter v1.1.0.',
    components: ['Admin UI (S3 + CF)', 'CloudFront API', 'Lambda FastAPI'],
    nodes: ['admin_ui', 'cf_api', 'l_api'],
    metric: 'OAC + X-Origin-Verify • Direct URL locked (403)',
  },
  {
    id: 2,
    phase: 'A',
    phaseLabel: 'Phase A · URL Discovery',
    color: '#E7157B',
    title: 'Persist job record and enqueue discovery-queue',
    short: 'Create job & SQS',
    desc: 'FastAPI writes the job record to Aurora Serverless v2 PostgreSQL 16 (private subnet, TCP 5432), pushes a compact message into Amazon SQS discovery-queue, and returns job_id immediately — replacing the fragile in-process asyncio.create_task() background jobs from the legacy monolith.',
    components: ['Lambda FastAPI', 'Aurora PG16', 'SQS discovery-queue'],
    nodes: ['l_api', 'aurora', 'q_disc'],
    metric: 'Durable queue • Survives API restarts',
  },
  {
    id: 3,
    phase: 'A',
    phaseLabel: 'Phase A · URL Discovery',
    color: '#3B48CC',
    title: 'Crawl sitemap / robots.txt with SSRF guard',
    short: 'Discover URLs',
    desc: 'Lambda Discovery sits outside the VPC ($0 NAT egress). It parses robots.txt and recursive sitemap.xml files, enforces strict SSRF protection (blocking private CIDRs and EC2 IMDS), normalizes URLs, and writes discovered paths to DynamoDB On-Demand for admin selection.',
    components: ['SQS discovery-queue', 'Lambda Discovery', 'Target Web', 'DynamoDB'],
    nodes: ['q_disc', 'l_disc', 'target_web', 'ddb'],
    metric: '$0 NAT • 158 paths in 3.83s (101 MB peak)',
  },
  {
    id: 4,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#E7157B',
    title: 'Admin selects URLs and fans out to SQS',
    short: 'Fan-out URLs',
    desc: 'After selecting the pages to index, FastAPI initializes atomic progress counters on DynamoDB (preserving counter fields via update_item instead of full put_item overwrites) and fans out URLs into SQS fetch-fast-queue for parallel serverless execution.',
    components: ['Admin UI', 'CloudFront API', 'Lambda FastAPI', 'SQS fetch-fast-queue'],
    nodes: ['admin_ui', 'cf_api', 'l_api', 'q_fast'],
    metric: 'Parallel SQS fan-out • Atomic counters',
  },
  {
    id: 5,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#ED7100',
    title: 'Tier 1: Lambda Fast-HTTP handles static docs',
    short: 'Fast-HTTP (Tier 1)',
    desc: 'SQS wakes lightweight ARM64 Lambda Fast-HTTP workers (httpx + trafilatura) outside the VPC ($0 NAT). Static documentation and marketing pages are fetched and converted into clean Markdown without ever launching a headless browser. On HTTP 403 or thin JS shells, the worker escalates cleanly to Tier 2.',
    components: ['SQS fetch-fast-queue', 'Lambda Fast-HTTP', 'Target Web'],
    nodes: ['q_fast', 'l_fast', 'target_web'],
    metric: '100% Fast-HTTP on FastAPI • 149 MB peak RAM',
  },
  {
    id: 6,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#ED7100',
    title: 'Tier 2: Lambda Chromium runs only on escalation',
    short: 'Chromium (Tier 2)',
    desc: 'Only SPA pages that fail lightweight extraction or return HTTP 403 bot walls are forwarded to SQS crawl-js-queue. A dedicated ARM64 Playwright/Chromium container Lambda (outside VPC) renders JavaScript and outputs clean Markdown. On static sites like FastAPI docs, it stays at zero invocations ($0.00).',
    components: ['Lambda Fast-HTTP', 'SQS crawl-js-queue', 'Lambda Chromium', 'Target Web'],
    nodes: ['l_fast', 'q_js', 'l_js', 'target_web'],
    metric: '0 invocations on FastAPI • $0.00 browser cost',
  },
  {
    id: 7,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#3F8624',
    title: 'SHA-256 deduplication and S3 snapshots',
    short: 'Dedup & S3',
    desc: 'Workers hash each cleaned Markdown document with SHA-256 and check DynamoDB. If unchanged from the previous crawl, the page is skipped immediately — saving 100% of downstream OpenAI embedding calls. New or updated pages store immutable raw .html.gz and cleaned .md snapshots in Amazon S3.',
    components: ['Lambda Fast-HTTP', 'Lambda Chromium', 'Amazon S3', 'DynamoDB'],
    nodes: ['l_fast', 'l_js', 's3_ing', 'ddb'],
    metric: '20/20 dedup skip (100%) • 4.30× faster re-crawl',
  },
  {
    id: 8,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#E7157B',
    title: 'Push compact S3 pointer to embed-queue',
    short: 'Pointer message',
    desc: 'Instead of stuffing large page text into SQS, crawl workers publish a tiny JSON pointer (s3_bucket, s3_key, content_sha256, domain_id, job_id) to SQS embed-queue. Messages stay well below SQS size limits, and each queue has its own Dead-Letter Queue (DLQ) for isolated retries.',
    components: ['Amazon S3', 'SQS embed-queue'],
    nodes: ['s3_ing', 'q_embed'],
    metric: 'Payload < 1 KB • 0 new DLQ errors',
  },
  {
    id: 9,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#3F8624',
    title: 'Read via Gateway VPCE & batch-embed via NAT',
    short: 'Batch OpenAI',
    desc: 'Lambda Embedder (inside the private subnet) pulls cleaned .md snapshots from S3 through a free S3 Gateway VPC Endpoint ($0/mo), chunks the content, batches embeddings, and calls OpenAI through a t4g.nano EC2 NAT instance ASG (multi-AZ failover; ~$7.36/mo active 24×7, $0 paused) instead of a $32/mo Managed NAT Gateway.',
    components: ['SQS embed-queue', 'Lambda Embedder', 'S3 & DDB VPCE ($0)', 'EC2 NAT ASG', 'OpenAI API'],
    nodes: ['q_embed', 'l_embed', 'vpce', 'nat', 'openai'],
    metric: '637 chunks embedded • 433 MB peak RAM',
  },
  {
    id: 10,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#3B48CC',
    title: 'Upsert vectors straight into Aurora PG16',
    short: 'Upsert pgvector',
    desc: 'Because Lambda Embedder runs in the same private subnet, it upserts pgvector embeddings directly into Aurora Serverless v2 PostgreSQL 16 over TLS-verified private TCP 5432 (no public database exposure) and increments atomic completed_urls counters in DynamoDB.',
    components: ['Lambda Embedder', 'Aurora PG16', 'DynamoDB'],
    nodes: ['l_embed', 'aurora', 'ddb'],
    metric: 'Private TLS 5432 • 0.0 ACU auto-pause',
  },
  {
    id: 11,
    phase: 'B',
    phaseLabel: 'Phase B · Crawl & Index',
    color: '#8C4FFF',
    title: 'Stream Fast-Path RAG chat through CloudFront',
    short: 'Chat streaming',
    desc: 'Visitors open the embedded chatbot widget (S3 + CloudFront). FastAPI Lambda runs content moderation and Aurora pgvector hybrid retrieval in parallel (asyncio.gather), skips Agno and Cohere Rerank entirely, reads single-session history from PostgreSQL, and streams tokens via Lambda Web Adapter RESPONSE_STREAM.',
    components: ['chatbot-widget', 'Admin UI', 'CloudFront API', 'Lambda FastAPI', 'Aurora PG16'],
    nodes: ['widget_ui', 'admin_ui', 'cf_api', 'l_api', 'aurora'],
    metric: '2.58s warm TTFT • 4.04× faster vs legacy',
  },
];

const LEGEND_ITEMS = [
  { color: '#8C4FFF', label: 'CloudFront / Edge' },
  { color: '#ED7100', label: 'Compute (Lambda / EC2 NAT)' },
  { color: '#E7157B', label: 'Messaging (SQS + DLQ)' },
  { color: '#3F8624', label: 'Storage (Amazon S3)' },
  { color: '#3B48CC', label: 'Database (DynamoDB / Aurora PG16)' },
  { color: '#147EBA', label: 'VPC / Gateway Endpoints ($0)' },
];

export default function SiteboticAwsArchitectureDiagram() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [phase, setPhase] = useState<PhaseFilter>('all');
  const [isPlaying, setIsPlaying] = useState(false);

  const visibleSteps = STEPS.filter((s) => phase === 'all' || s.phase === phase);
  const visibleStepIds = visibleSteps.map((s) => s.id);
  const stepObj = activeStep !== null ? STEPS.find((s) => s.id === activeStep) ?? null : null;

  useEffect(() => {
    if (!isPlaying) return;
    const ids = STEPS.filter((s) => phase === 'all' || s.phase === phase).map((s) => s.id);
    if (ids.length === 0) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev === null) return ids[0];
        const idx = ids.indexOf(prev);
        return ids[(idx + 1) % ids.length];
      });
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPlaying, phase]);

  const selectStep = (stepId: number | null) => {
    setIsPlaying(false);
    if (stepId !== null && phase !== 'all') {
      const target = STEPS.find((s) => s.id === stepId);
      if (target && target.phase !== phase) {
        setPhase('all');
      }
    }
    setActiveStep(stepId);
  };

  const handlePhaseChange = (nextPhase: PhaseFilter) => {
    setIsPlaying(false);
    setPhase(nextPhase);
    setActiveStep(null);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    if (visibleStepIds.length === 0) return;
    if (activeStep === null) {
      setActiveStep(visibleStepIds[visibleStepIds.length - 1]);
      return;
    }
    const idx = visibleStepIds.indexOf(activeStep);
    setActiveStep(visibleStepIds[(idx - 1 + visibleStepIds.length) % visibleStepIds.length]);
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (visibleStepIds.length === 0) return;
    if (activeStep === null) {
      setActiveStep(visibleStepIds[0]);
      return;
    }
    const idx = visibleStepIds.indexOf(activeStep);
    setActiveStep(visibleStepIds[(idx + 1) % visibleStepIds.length]);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (visibleStepIds.length > 0 && activeStep === null) {
      setActiveStep(visibleStepIds[0]);
    }
    setIsPlaying(true);
  };

  const handleNodeClick = (nodeSteps: number[]) => {
    setIsPlaying(false);
    const currentIdx = activeStep !== null ? nodeSteps.indexOf(activeStep) : -1;
    const nextStep = nodeSteps[(currentIdx + 1) % nodeSteps.length];
    selectStep(nextStep);
  };

  const pathClass = (step: number) => {
    if (stepObj) return `aws-flow-path ${step === stepObj.id ? 'active' : 'dimmed'}`;
    if (!visibleStepIds.includes(step)) return 'aws-flow-path dimmed';
    return 'aws-flow-path';
  };

  const badgeClass = (step: number) => {
    if (stepObj) return `aws-flow-badge ${step === stepObj.id ? 'active' : 'dimmed'}`;
    if (!visibleStepIds.includes(step)) return 'aws-flow-badge dimmed';
    return 'aws-flow-badge';
  };

  const nodeClass = (nodeId: string, nodeSteps: number[]) => {
    if (stepObj) return `aws-node-card ${stepObj.nodes.includes(nodeId) ? 'active' : 'dimmed'}`;
    if (!nodeSteps.some((s) => visibleStepIds.includes(s))) return 'aws-node-card dimmed';
    return 'aws-node-card';
  };

  const cardRectClass = 'fill-white dark:fill-[#191816] stroke-stone-300 dark:stroke-stone-700';
  const nodeTitleClass = 'fill-stone-900 dark:fill-stone-100';
  const nodeSubClass = 'fill-stone-500 dark:fill-stone-400';

  return (
    <div className="my-10 not-prose space-y-4">
      {/* Control Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 rounded-2xl p-3 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-1 sm:pb-0">
          {(
            [
              { id: 'all', label: 'All Steps (1–11)' },
              { id: 'A', label: 'Phase A: Discovery (1–3)' },
              { id: 'B', label: 'Phase B: Crawl & Index (4–11)' },
            ] as const
          ).map((item) => {
            const active = phase === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePhaseChange(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-primary text-white border-transparent'
                    : 'bg-transparent text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-subtle-light dark:hover:bg-subtle-dark'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-subtle-light dark:hover:bg-subtle-dark transition-colors"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#ED7100] text-white hover:opacity-90 transition-opacity"
          >
            {isPlaying ? 'Pause' : 'Auto-Play'}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-subtle-light dark:hover:bg-subtle-dark transition-colors"
          >
            Next
          </button>
          <button
            type="button"
            onClick={() => handlePhaseChange('all')}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:bg-subtle-light dark:hover:bg-subtle-dark transition-colors"
          >
            Show All
          </button>
        </div>
      </div>

      {/* Interactive AWS-Styled SVG Diagram */}
      <div className="bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 rounded-2xl p-2 sm:p-4 shadow-sm">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 1180 710"
            className="w-full min-w-[920px] h-auto block select-none font-sans"
            role="img"
            aria-label="SiteBotic AWS Serverless Crawl, Index, and Streaming RAG Architecture Diagram"
          >
            <defs>
              <marker id="sb-arr-purple" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#8C4FFF" />
              </marker>
              <marker id="sb-arr-orange" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#ED7100" />
              </marker>
              <marker id="sb-arr-pink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#E7157B" />
              </marker>
              <marker id="sb-arr-green" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#3F8624" />
              </marker>
              <marker id="sb-arr-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#3B48CC" />
              </marker>
              <marker id="sb-arr-teal" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#147EBA" />
              </marker>
              <marker id="sb-arr-slate" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#64748B" />
              </marker>

              {/* Official-style AWS SVG Icon Tiles (40x40) */}
              <g id="sb-icon-cloudfront">
                <rect width="40" height="40" rx="8" fill="#8C4FFF" />
                <circle cx="20" cy="20" r="11" fill="none" stroke="#fff" strokeWidth="1.8" />
                <ellipse cx="20" cy="20" rx="5.2" ry="11" fill="none" stroke="#fff" strokeWidth="1.5" />
                <line x1="9" y1="20" x2="31" y2="20" stroke="#fff" strokeWidth="1.5" />
                <circle cx="20" cy="9" r="2.2" fill="#fff" />
                <circle cx="29.5" cy="14" r="2.2" fill="#fff" />
                <circle cx="10.5" cy="26" r="2.2" fill="#fff" />
              </g>

              <g id="sb-icon-s3">
                <rect width="40" height="40" rx="8" fill="#3F8624" />
                <ellipse cx="20" cy="12" rx="10" ry="3.2" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M10 12 L12.5 29 C12.5 30.8 15.8 32 20 32 C24.2 32 27.5 30.8 27.5 29 L30 12" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M12.5 19.5 C15 21.5 25 21.5 27.5 19.5" fill="none" stroke="#fff" strokeWidth="1.4" />
                <path d="M29.5 14 C33.2 14.2 33.5 22 28.8 23" fill="none" stroke="#fff" strokeWidth="1.6" />
              </g>

              <g id="sb-icon-lambda">
                <rect width="40" height="40" rx="8" fill="#ED7100" />
                <path d="M13 10 H18.5 L26.5 30 H22.2 L19.8 23.2 L15 30 H10.5 L18.1 19.2 L16.2 14 H13 Z" fill="#fff" />
              </g>

              <g id="sb-icon-sqs">
                <rect width="40" height="40" rx="8" fill="#E7157B" />
                <rect x="8" y="13" width="6" height="14" rx="1.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                <rect x="17" y="13" width="6" height="14" rx="1.5" fill="#fff" fillOpacity="0.92" />
                <rect x="26" y="13" width="6" height="14" rx="1.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M14 20 H17 M23 20 H26" stroke="#fff" strokeWidth="1.6" />
              </g>

              <g id="sb-icon-dynamodb">
                <rect width="40" height="40" rx="8" fill="#3B48CC" />
                <ellipse cx="19" cy="12" rx="9" ry="3" fill="none" stroke="#fff" strokeWidth="1.7" />
                <path d="M10 12 V27 C10 28.8 14 30 19 30 C21 30 23 29.7 24.5 29.1" fill="none" stroke="#fff" strokeWidth="1.7" />
                <path d="M10 19.5 C10 21.2 14 22.5 19 22.5 C20.5 22.5 22 22.3 23.3 22" fill="none" stroke="#fff" strokeWidth="1.5" />
                <polygon points="29,13 23,23 27.5,23 25.5,32 33,20.5 28.5,20.5" fill="#FFD166" />
              </g>

              <g id="sb-icon-aurora">
                <rect width="40" height="40" rx="8" fill="#3B48CC" />
                <ellipse cx="20" cy="11.5" rx="10.5" ry="3.2" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M9.5 11.5 V28.5 C9.5 30.3 14.2 31.8 20 31.8 C25.8 31.8 30.5 30.3 30.5 28.5 V11.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M9.5 17.5 C9.5 19.3 14.2 20.8 20 20.8 C25.8 20.8 30.5 19.3 30.5 17.5" fill="none" stroke="#fff" strokeWidth="1.4" />
                <path d="M9.5 23.2 C9.5 25 14.2 26.5 20 26.5 C25.8 26.5 30.5 25 30.5 23.2" fill="none" stroke="#fff" strokeWidth="1.4" />
              </g>

              <g id="sb-icon-ec2">
                <rect width="40" height="40" rx="8" fill="#ED7100" />
                <rect x="12" y="12" width="16" height="16" rx="2" fill="none" stroke="#fff" strokeWidth="1.8" />
                <rect x="16" y="16" width="8" height="8" rx="1" fill="#fff" fillOpacity="0.88" />
                <path d="M16 8 V12 M20 8 V12 M24 8 V12 M16 28 V32 M20 28 V32 M24 28 V32 M8 16 H12 M8 20 H12 M8 24 H12 M28 16 H32 M28 20 H32 M28 24 H32" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              <g id="sb-icon-vpce">
                <rect width="40" height="40" rx="8" fill="#147EBA" />
                <rect x="9" y="11" width="22" height="18" rx="3" fill="none" stroke="#fff" strokeWidth="1.8" strokeDasharray="3 2" />
                <path d="M14 20 H26 M22 16 L26 20 L22 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              <g id="sb-icon-globe">
                <rect width="40" height="40" rx="8" fill="#475569" />
                <circle cx="20" cy="20" r="10.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                <ellipse cx="20" cy="20" rx="5" ry="10.5" fill="none" stroke="#fff" strokeWidth="1.4" />
                <line x1="9.5" y1="16" x2="30.5" y2="16" stroke="#fff" strokeWidth="1.3" />
                <line x1="9.5" y1="24" x2="30.5" y2="24" stroke="#fff" strokeWidth="1.3" />
              </g>

              <g id="sb-icon-ai">
                <rect width="40" height="40" rx="8" fill="#334155" />
                <path d="M20 9 L23 17 L31 20 L23 23 L20 31 L17 23 L9 20 L17 17 Z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
                <circle cx="20" cy="20" r="2.2" fill="#fff" />
              </g>

              <g id="sb-icon-chromium">
                <rect width="40" height="40" rx="8" fill="#ED7100" />
                <circle cx="20" cy="20" r="10.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                <circle cx="20" cy="20" r="4.2" fill="#fff" />
                <path d="M20 15.8 H29.5 M16.3 22.1 L11.5 13.8 M23.6 22.1 L18.8 30.3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            </defs>

            {/* Title Bar */}
            <rect
              x="16"
              y="10"
              width="1148"
              height="30"
              rx="6"
              className="fill-stone-100 dark:fill-stone-800/80 stroke-stone-300 dark:stroke-stone-700"
            />
            <text x="28" y="29" className="text-[11.5px] font-bold tracking-wide fill-stone-900 dark:fill-stone-100">
              SITEBOTIC TARGET ARCHITECTURE: AWS SERVERLESS (us-east-1) — HAPPY PATH (STEPS 1 → 11)
            </text>
            <text x="1152" y="29" textAnchor="end" className="text-[11.5px] font-bold fill-[#ED7100]">
              Phase A: 1–3 | Phase B: 4–11
            </text>

            {/* Zones */}
            <rect x="16" y="54" width="198" height="640" rx="12" fill="#8C4FFF" fillOpacity="0.05" stroke="#8C4FFF" strokeWidth="1.6" strokeDasharray="6 4" />
            <text x="28" y="75" className="text-[12px] font-bold fill-[#8C4FFF]">Client &amp; Global Edge</text>

            <rect x="252" y="54" width="706" height="340" rx="12" fill="#ED7100" fillOpacity="0.04" stroke="#ED7100" strokeWidth="1.6" strokeDasharray="6 4" />
            <text x="266" y="75" className="text-[12px] font-bold fill-[#ED7100]">
              AWS Serverless Ingestion (Outside VPC — $0 NAT egress, parallel scale-out)
            </text>

            <rect x="252" y="416" width="706" height="278" rx="12" fill="#147EBA" fillOpacity="0.05" stroke="#147EBA" strokeWidth="1.6" />
            <text x="266" y="437" className="text-[12px] font-bold fill-[#147EBA]">
              AWS VPC (Private Subnets + Free Gateway VPCE + Multi-AZ NAT ASG)
            </text>

            <rect x="266" y="452" width="448" height="226" rx="10" fill="#3B48CC" fillOpacity="0.05" stroke="#3B48CC" strokeWidth="1.4" strokeDasharray="5 3" />
            <text x="278" y="471" className="text-[11.5px] font-bold fill-[#3B48CC]">Private Subnet (No Public IP)</text>

            <rect x="728" y="452" width="214" height="94" rx="10" fill="#147EBA" fillOpacity="0.07" stroke="#147EBA" strokeWidth="1.3" strokeDasharray="4 3" />
            <text x="740" y="471" className="text-[11.5px] font-bold fill-[#147EBA]">Gateway Endpoints ($0/mo)</text>

            <rect x="728" y="560" width="214" height="118" rx="10" fill="#3F8624" fillOpacity="0.06" stroke="#3F8624" strokeWidth="1.4" strokeDasharray="5 3" />
            <text x="740" y="579" className="text-[11.5px] font-bold fill-[#3F8624]">Public Subnet (Multi-AZ ASG)</text>

            <rect x="978" y="54" width="186" height="640" rx="12" fill="#64748B" fillOpacity="0.05" stroke="#64748B" strokeWidth="1.5" strokeDasharray="6 4" />
            <text x="992" y="75" className="text-[12px] font-bold fill-[#64748B]">External / Internet</text>

            {/* Connections Layer */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Step 1 */}
              <path className={pathClass(1)} stroke="#8C4FFF" strokeWidth="2.4" markerEnd="url(#sb-arr-purple)" d="M 115 170 L 115 316" />
              <path className={pathClass(1)} stroke="#8C4FFF" strokeWidth="2.4" markerEnd="url(#sb-arr-purple)" d="M 200 352 L 234 352 L 234 510 L 278 510" />

              {/* Step 2 */}
              <path className={pathClass(2)} stroke="#E7157B" strokeWidth="2.2" markerEnd="url(#sb-arr-pink)" d="M 332 486 L 332 444 L 243 444 L 243 130 L 266 130" />
              <path className={pathClass(2)} stroke="#3B48CC" strokeWidth="2.1" strokeDasharray="4 3" markerEnd="url(#sb-arr-blue)" d="M 366 554 L 366 588 L 380 588" />

              {/* Step 3 */}
              <path className={pathClass(3)} stroke="#E7157B" strokeWidth="2.3" markerEnd="url(#sb-arr-pink)" d="M 418 130 L 456 130" />
              <path className={pathClass(3)} stroke="#64748B" strokeWidth="2.2" markerEnd="url(#sb-arr-slate)" d="M 552 100 L 552 88 L 1071 88 L 1071 168" />
              <path className={pathClass(3)} stroke="#3B48CC" strokeWidth="2.2" markerEnd="url(#sb-arr-blue)" d="M 622 130 L 766 130" />

              {/* Step 4 */}
              <path className={pathClass(4)} stroke="#E7157B" strokeWidth="2.3" markerEnd="url(#sb-arr-pink)" d="M 380 486 L 380 404 L 258 404 L 258 228 L 266 228" />

              {/* Step 5 */}
              <path className={pathClass(5)} stroke="#E7157B" strokeWidth="2.3" markerEnd="url(#sb-arr-pink)" d="M 418 228 L 456 228" />
              <path className={pathClass(5)} stroke="#ED7100" strokeWidth="2.2" markerEnd="url(#sb-arr-orange)" d="M 622 214 L 742 214 L 742 182 L 994 182" />

              {/* Step 6 */}
              <path className={pathClass(6)} stroke="#ED7100" strokeWidth="2.3" markerEnd="url(#sb-arr-orange)" d="M 538 260 L 538 278 L 342 278 L 342 296" />
              <path className={pathClass(6)} stroke="#E7157B" strokeWidth="2.3" markerEnd="url(#sb-arr-pink)" d="M 418 328 L 456 328" />
              <path className={pathClass(6)} stroke="#ED7100" strokeWidth="2.2" markerEnd="url(#sb-arr-orange)" d="M 622 312 L 690 312 L 690 232 L 994 232" />

              {/* Step 7 */}
              <path className={pathClass(7)} stroke="#3F8624" strokeWidth="2.3" markerEnd="url(#sb-arr-green)" d="M 622 232 L 766 232" />
              <path className={pathClass(7)} stroke="#3F8624" strokeWidth="2.1" strokeDasharray="4 3" markerEnd="url(#sb-arr-green)" d="M 622 332 L 714 332 L 714 248 L 766 248" />
              <path className={pathClass(7)} stroke="#3B48CC" strokeWidth="2.0" strokeDasharray="4 3" markerEnd="url(#sb-arr-blue)" d="M 852 196 L 852 164" />

              {/* Step 8 */}
              <path className={pathClass(8)} stroke="#E7157B" strokeWidth="2.3" markerEnd="url(#sb-arr-pink)" d="M 852 262 L 852 296" />

              {/* Step 9 */}
              <path className={pathClass(9)} stroke="#E7157B" strokeWidth="2.3" markerEnd="url(#sb-arr-pink)" d="M 852 360 L 852 404 L 598 404 L 598 486" />
              <path className={pathClass(9)} stroke="#147EBA" strokeWidth="2.1" strokeDasharray="4 3" markerEnd="url(#sb-arr-teal)" d="M 690 508 L 740 508" />
              <path className={pathClass(9)} stroke="#3F8624" strokeWidth="2.3" markerEnd="url(#sb-arr-green)" d="M 690 538 L 716 538 L 716 626 L 740 626" />
              <path className={pathClass(9)} stroke="#3F8624" strokeWidth="2.3" markerEnd="url(#sb-arr-green)" d="M 926 626 L 994 626" />

              {/* Step 10 */}
              <path className={pathClass(10)} stroke="#3B48CC" strokeWidth="2.5" markerEnd="url(#sb-arr-blue)" d="M 562 554 L 562 588" />

              {/* Step 11 */}
              <path className={pathClass(11)} stroke="#8C4FFF" strokeWidth="2.4" markerEnd="url(#sb-arr-purple)" d="M 115 540 L 115 390" />
              <path className={pathClass(11)} stroke="#3B48CC" strokeWidth="2.2" markerEnd="url(#sb-arr-blue)" d="M 418 554 L 418 588" />
            </g>

            {/* AWS Service Nodes */}
            {/* Zone 1 */}
            <g className={nodeClass('admin_ui', [1, 4, 11])} onClick={() => handleNodeClick([1, 4, 11])}>
              <rect x="30" y="102" width="170" height="68" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-s3" x="40" y="116" />
              <text x="88" y="131" className={`text-[12px] font-bold ${nodeTitleClass}`}>Admin React UI</text>
              <text x="88" y="149" className={`text-[11.5px] ${nodeSubClass}`}>S3 + CloudFront</text>
            </g>

            <g className={nodeClass('cf_api', [1, 4, 11])} onClick={() => handleNodeClick([1, 4, 11])}>
              <rect x="30" y="318" width="170" height="72" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-cloudfront" x="40" y="334" />
              <text x="88" y="348" className={`text-[12px] font-bold ${nodeTitleClass}`}>CloudFront API</text>
              <text x="88" y="366" className={`text-[11.5px] ${nodeSubClass}`}>HTTPS + Stream</text>
            </g>

            <g className={nodeClass('widget_ui', [11])} onClick={() => handleNodeClick([11])}>
              <rect x="30" y="542" width="170" height="68" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-cloudfront" x="40" y="556" />
              <text x="88" y="571" className={`text-[12px] font-bold ${nodeTitleClass}`}>chatbot-widget</text>
              <text x="88" y="589" className={`text-[11.5px] ${nodeSubClass}`}>Iframe (S3 + CF)</text>
            </g>

            {/* Zone 2: Row 1 */}
            <g className={nodeClass('q_disc', [2, 3])} onClick={() => handleNodeClick([2, 3])}>
              <rect x="268" y="98" width="150" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-sqs" x="278" y="110" />
              <text x="326" y="125" className={`text-[12px] font-bold ${nodeTitleClass}`}>Amazon SQS</text>
              <text x="326" y="143" className={`text-[11.5px] ${nodeSubClass}`}>discovery-queue</text>
            </g>

            <g className={nodeClass('l_disc', [3])} onClick={() => handleNodeClick([3])}>
              <rect x="458" y="98" width="164" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-lambda" x="468" y="110" />
              <text x="516" y="125" className={`text-[12px] font-bold ${nodeTitleClass}`}>Lambda Discovery</text>
              <text x="516" y="143" className={`text-[11.5px] ${nodeSubClass}`}>sitemap + SSRF</text>
            </g>

            <g className={nodeClass('ddb', [3, 4, 7, 10])} onClick={() => handleNodeClick([3, 4, 7, 10])}>
              <rect x="768" y="98" width="174" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-dynamodb" x="778" y="110" />
              <text x="826" y="125" className={`text-[12px] font-bold ${nodeTitleClass}`}>DynamoDB</text>
              <text x="826" y="143" className={`text-[11.5px] ${nodeSubClass}`}>On-Demand + TTL</text>
            </g>

            {/* Zone 2: Row 2 */}
            <g className={nodeClass('q_fast', [4, 5])} onClick={() => handleNodeClick([4, 5])}>
              <rect x="268" y="196" width="150" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-sqs" x="278" y="208" />
              <text x="326" y="223" className={`text-[12px] font-bold ${nodeTitleClass}`}>Amazon SQS</text>
              <text x="326" y="241" className={`text-[11.5px] ${nodeSubClass}`}>fetch-fast-queue</text>
            </g>

            <g className={nodeClass('l_fast', [5, 6, 7])} onClick={() => handleNodeClick([5, 6, 7])}>
              <rect x="458" y="196" width="164" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-lambda" x="468" y="208" />
              <text x="516" y="223" className={`text-[12px] font-bold ${nodeTitleClass}`}>Lambda Fast-HTTP</text>
              <text x="516" y="241" className={`text-[11.5px] ${nodeSubClass}`}>httpx + 403→JS</text>
            </g>

            <g className={nodeClass('s3_ing', [7, 8, 9])} onClick={() => handleNodeClick([7, 8, 9])}>
              <rect x="768" y="196" width="174" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-s3" x="778" y="208" />
              <text x="826" y="223" className={`text-[12px] font-bold ${nodeTitleClass}`}>Amazon S3</text>
              <text x="826" y="241" className={`text-[11.5px] ${nodeSubClass}`}>raw/ + cleaned.md</text>
            </g>

            {/* Zone 2: Row 3 */}
            <g className={nodeClass('q_js', [6])} onClick={() => handleNodeClick([6])}>
              <rect x="268" y="296" width="150" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-sqs" x="278" y="308" />
              <text x="326" y="323" className={`text-[12px] font-bold ${nodeTitleClass}`}>Amazon SQS</text>
              <text x="326" y="341" className={`text-[11.5px] ${nodeSubClass}`}>crawl-js-queue</text>
            </g>

            <g className={nodeClass('l_js', [6, 7])} onClick={() => handleNodeClick([6, 7])}>
              <rect x="458" y="296" width="164" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-chromium" x="468" y="308" />
              <text x="516" y="323" className={`text-[12px] font-bold ${nodeTitleClass}`}>Lambda Chromium</text>
              <text x="516" y="341" className={`text-[11.5px] ${nodeSubClass}`}>ARM64 (JS/403)</text>
            </g>

            <g className={nodeClass('q_embed', [8, 9])} onClick={() => handleNodeClick([8, 9])}>
              <rect x="768" y="296" width="174" height="64" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-sqs" x="778" y="308" />
              <text x="826" y="323" className={`text-[12px] font-bold ${nodeTitleClass}`}>Amazon SQS</text>
              <text x="826" y="341" className={`text-[11.5px] ${nodeSubClass}`}>embed-queue</text>
            </g>

            {/* Zone 3: Private Subnet */}
            <g className={nodeClass('l_api', [1, 2, 4, 11])} onClick={() => handleNodeClick([1, 2, 4, 11])}>
              <rect x="280" y="488" width="184" height="66" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-lambda" x="290" y="501" />
              <text x="338" y="516" className={`text-[12px] font-bold ${nodeTitleClass}`}>Lambda FastAPI</text>
              <text x="338" y="534" className={`text-[11.5px] ${nodeSubClass}`}>Web Adapter v1.1.0</text>
            </g>

            <g className={nodeClass('l_embed', [9, 10])} onClick={() => handleNodeClick([9, 10])}>
              <rect x="506" y="488" width="184" height="66" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-lambda" x="516" y="501" />
              <text x="564" y="516" className={`text-[12px] font-bold ${nodeTitleClass}`}>Lambda Embedder</text>
              <text x="564" y="534" className={`text-[11.5px] ${nodeSubClass}`}>Batch OpenAI Embed</text>
            </g>

            <g className={nodeClass('aurora', [2, 10, 11])} onClick={() => handleNodeClick([2, 10, 11])}>
              <rect x="358" y="590" width="268" height="68" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-aurora" x="370" y="604" />
              <text x="418" y="619" className={`text-[12px] font-bold ${nodeTitleClass}`}>Aurora PG 16</text>
              <text x="418" y="637" className={`text-[11.5px] ${nodeSubClass}`}>pgvector · 0.0 ACU Auto-Pause</text>
            </g>

            {/* Zone 3: VPCE & NAT */}
            <g className={nodeClass('vpce', [9, 10])} onClick={() => handleNodeClick([9, 10])}>
              <rect x="742" y="484" width="184" height="52" rx="9" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-vpce" x="750" y="490" />
              <text x="798" y="507" className={`text-[12px] font-bold ${nodeTitleClass}`}>S3 &amp; DDB VPCE</text>
              <text x="798" y="524" className={`text-[11.5px] ${nodeSubClass}`}>Internal AWS ($0)</text>
            </g>

            <g className={nodeClass('nat', [9])} onClick={() => handleNodeClick([9])}>
              <rect x="742" y="592" width="184" height="66" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-ec2" x="752" y="605" />
              <text x="800" y="620" className={`text-[12px] font-bold ${nodeTitleClass}`}>EC2 NAT ASG</text>
              <text x="800" y="638" className={`text-[11.5px] ${nodeSubClass}`}>t4g.nano ($0 paused)</text>
            </g>

            {/* Zone 4: External */}
            <g className={nodeClass('target_web', [3, 5, 6])} onClick={() => handleNodeClick([3, 5, 6])}>
              <rect x="996" y="170" width="150" height="78" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-globe" x="1008" y="189" />
              <text x="1056" y="205" className={`text-[12px] font-bold ${nodeTitleClass}`}>Target Web</text>
              <text x="1056" y="223" className={`text-[11.5px] ${nodeSubClass}`}>Site to Index</text>
            </g>

            <g className={nodeClass('openai', [9])} onClick={() => handleNodeClick([9])}>
              <rect x="996" y="586" width="150" height="78" rx="10" strokeWidth="1.5" className={cardRectClass} />
              <use href="#sb-icon-ai" x="1008" y="605" />
              <text x="1056" y="621" className={`text-[12px] font-bold ${nodeTitleClass}`}>OpenAI API</text>
              <text x="1056" y="639" className={`text-[11.5px] ${nodeSubClass}`}>Embeddings / LLM</text>
            </g>

            {/* Numbered Step Badges */}
            {[
              { id: 1, x: 115, y: 245, color: '#8C4FFF' },
              { id: 2, x: 243, y: 180, color: '#E7157B' },
              { id: 3, x: 692, y: 130, color: '#3B48CC' },
              { id: 4, x: 258, y: 366, color: '#E7157B' },
              { id: 5, x: 700, y: 214, color: '#ED7100' },
              { id: 6, x: 437, y: 328, color: '#ED7100' },
              { id: 7, x: 736, y: 232, color: '#3F8624' },
              { id: 8, x: 852, y: 279, color: '#E7157B' },
              { id: 9, x: 960, y: 626, color: '#3F8624' },
              { id: 10, x: 562, y: 571, color: '#3B48CC' },
              { id: 11, x: 115, y: 466, color: '#8C4FFF' },
            ].map((b) => (
              <g
                key={b.id}
                className={badgeClass(b.id)}
                transform={`translate(${b.x}, ${b.y})`}
                onClick={() => selectStep(activeStep === b.id ? null : b.id)}
              >
                <circle r="13" fill={b.color} stroke="#ffffff" strokeWidth="2" />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="text-[12px] font-bold fill-white pointer-events-none"
                >
                  {b.id}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Active Step Inspector Card */}
      <div className="bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: stepObj ? stepObj.color : '#ED7100' }}
              >
                {stepObj ? stepObj.id : '★'}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full border border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400">
                {stepObj
                  ? stepObj.phaseLabel
                  : phase === 'A'
                  ? 'Phase A (1–3)'
                  : phase === 'B'
                  ? 'Phase B (4–11)'
                  : 'Full Flow (1–11)'}
              </span>
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 m-0">
                {stepObj
                  ? stepObj.title
                  : 'Click any numbered badge (1–11), AWS node, or Auto-Play to trace SiteBotic end-to-end'}
              </h3>
            </div>
            <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed m-0">
              {stepObj
                ? stepObj.desc
                : 'Read the architecture from 1 → 11: Phase A (1–3) discovers URLs via sitemap/robots outside the VPC ($0 NAT). Phase B (4–11) fans out crawling to lightweight Fast-HTTP Lambdas (escalating to Chromium only for JS/403 pages), deduplicates via SHA-256 on DynamoDB, archives snapshots in S3, batch-embeds through a free S3 Gateway Endpoint + t4g.nano NAT ASG, upserts directly into Aurora PG16 pgvector, and streams chat responses back through CloudFront.'}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {(stepObj
                ? stepObj.components
                : ['Outside VPC = $0 NAT', 'Tiered Crawl', 'SQS + DLQ', 'SHA-256 Dedup', 'Web Adapter v1.1.0']
              ).map((label) => (
                <span
                  key={label}
                  className="px-2 py-0.5 rounded-md text-xs font-medium bg-subtle-light dark:bg-subtle-dark border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="shrink-0 px-3 py-2 rounded-xl bg-subtle-light dark:bg-subtle-dark border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-800 dark:text-stone-200 whitespace-nowrap self-start">
            {stepObj ? stepObj.metric : 'Actual Dec 2026 bill: $0.1453'}
          </div>
        </div>
      </div>

      {/* 11-Step Timeline Strip */}
      <div className="bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 rounded-2xl p-3 shadow-sm">
        <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-2 px-1">
          Quick-jump timeline (1 → 11)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {STEPS.map((s) => {
            const inPhase = visibleStepIds.includes(s.id);
            const isSelected = activeStep === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectStep(s.id)}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-xs transition-all min-w-0 ${
                  isSelected
                    ? 'border-[#ED7100] ring-2 ring-[#ED7100]/40 bg-subtle-light dark:bg-subtle-dark'
                    : 'border-stone-200 dark:border-stone-800 hover:bg-subtle-light dark:hover:bg-subtle-dark'
                } ${inPhase ? 'opacity-100' : 'opacity-40'}`}
              >
                <span
                  className="w-5 h-5 rounded-full text-white font-bold flex items-center justify-center shrink-0 text-[11px]"
                  style={{ backgroundColor: s.color }}
                >
                  {s.id}
                </span>
                <span className="truncate font-medium text-stone-800 dark:text-stone-200">{s.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Legend */}
      <div className="bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 rounded-2xl p-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-500 dark:text-stone-400">
        <span className="font-semibold text-stone-800 dark:text-stone-200">AWS color legend:</span>
        {LEGEND_ITEMS.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded shrink-0" style={{ backgroundColor: item.color }} />
            <span>{item.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
