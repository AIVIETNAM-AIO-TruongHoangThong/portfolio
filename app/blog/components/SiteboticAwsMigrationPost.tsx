import type { ReactNode } from 'react';
import SiteboticAwsArchitectureDiagram from './SiteboticAwsArchitectureDiagram';

const CODE_CLASS = 'font-mono text-sm px-1.5 py-0.5 bg-stone-200 dark:bg-stone-800 rounded';

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary dark:text-primary-light underline underline-offset-4 decoration-primary/40 hover:decoration-primary dark:decoration-primary-light/40 dark:hover:decoration-primary-light transition-colors"
    >
      {children}
    </a>
  );
}

export default function SiteboticAwsMigrationPost() {
  return (
    <>
      {/* SECTION 01 */}
      <section id="beyond-exam-flashcards" className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <span className="font-mono text-sm text-primary dark:text-primary-light font-bold">01.</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 dark:text-stone-100 m-0">
            Beyond Exam Flashcards: Why SiteBotic Needed Real Cloud Architecture
          </h2>
        </div>

        <p>
          Passing the <strong><ExtLink href="https://aws.amazon.com/certification/certified-solutions-architect-associate/">AWS Solutions Architect – Associate (SAA-C03)</ExtLink></strong> exam feels great for about forty-eight hours. Then a quiet question kicks in: <em>can you take a real production app, re-architect it on AWS without burning money, and prove it is better with numbers?</em>
        </p>

        <p>
          I had the perfect testbed: <strong><ExtLink href="https://app.sitebotic.com">SiteBotic</ExtLink></strong>, a multi-tenant embeddable RAG chatbot platform. Point it at a website, crawl the pages, embed them into <code className={CODE_CLASS}>pgvector</code>, and drop a chat widget onto any page. Simple on paper. In practice, the whole stack ran on a single <strong>4 vCPU / 16 GB VPS</strong> (FastAPI, PostgreSQL, Redis, a job queue, headless Chromium, and an agent framework), and it struggled under real end-to-end workloads for three reasons:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          {[
            {
              tag: 'PROBLEM 01',
              title: 'Chromium for Everything',
              body: 'Even plain static HTML pages spun up headless Chromium, competing for CPU and RAM with the same server answering live chat requests.',
            },
            {
              tag: 'PROBLEM 02',
              title: 'No Content Dedup',
              body: 'Re-crawling unchanged pages re-fetched and re-embedded everything, wasting both time and embedding credits.',
            },
            {
              tag: 'PROBLEM 03',
              title: 'Slow Chat Replies',
              body: 'Each user message waited behind a chain of sequential network calls before the first word appeared.',
            },
          ].map((item) => (
            <div
              key={item.tag}
              className="p-5 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800"
            >
              <div className="font-mono text-[11px] font-bold tracking-widest text-primary dark:text-primary-light uppercase mb-2">
                {item.tag}
              </div>
              <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 mb-2 m-0">
                {item.title}
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed m-0">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-display text-xl text-stone-700 dark:text-stone-300 my-6 bg-primary/5">
          &ldquo;The server bill kept ticking 24×7 even at zero traffic, yet the app still stalled under load. That wasn&apos;t a server-size problem. It was an architecture problem.&rdquo;
        </blockquote>
      </section>

      {/* SECTION 02 */}
      <section id="target-aws-architecture" className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <span className="font-mono text-sm text-primary dark:text-primary-light font-bold">02.</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 dark:text-stone-100 m-0">
            The Target Architecture: Serverless, Event-Driven, Scale-to-Zero
          </h2>
        </div>

        <p>
          Instead of lifting and shifting containers onto EC2, I rebuilt SiteBotic as a <strong>serverless-first</strong> system in <code className={CODE_CLASS}>us-east-1</code>, managed with Terraform. Click through steps <strong>1 → 11</strong> (or hit <strong>Auto-Play</strong>) to follow a domain from discovery to live streaming chat:
        </p>

        <SiteboticAwsArchitectureDiagram />

        <p>Five design decisions turn textbook SAA-C03 theory into real cost and latency wins:</p>

        <div className="space-y-4 my-6">
          {[
            {
              title: 'Crawl Lambdas live outside the VPC',
              detail:
                'Only the API and Embedder need private access to the database. Keeping the discovery and crawl Lambdas outside the VPC gives them direct internet access with zero NAT charges.',
            },
            {
              title: 'Tiered crawling: cheap first, Chromium only when needed',
              detail:
                'A lightweight HTTP Lambda handles static pages. Only JavaScript-heavy or bot-blocked pages escalate to a Chromium container Lambda through a second queue.',
            },
            {
              title: 'SQS + DLQ between every stage',
              detail:
                'Each stage has its own queue and dead-letter queue, so one bad URL never breaks a whole job, and every stage scales out in parallel.',
            },
            {
              title: 'A NAT instance instead of a NAT Gateway',
              detail:
                'A managed NAT Gateway costs about $32/month before any traffic. A t4g.nano NAT instance in an Auto Scaling Group costs about $7/month running and $0 when paused, and S3/DynamoDB traffic skips it entirely through free Gateway VPC Endpoints.',
            },
            {
              title: 'AWS Lambda Web Adapter for streaming',
              detail:
                'An open-source project SAA-C03 never mentions. It lets the existing FastAPI app run on Lambda and stream tokens through a Function URL behind CloudFront, with no handler rewrite.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800"
            >
              <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 mb-1.5 m-0">
                {item.title}
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed m-0">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 03 */}
      <section id="why-chat-was-slow" className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <span className="font-mono text-sm text-primary dark:text-primary-light font-bold">03.</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 dark:text-stone-100 m-0">
            Why the Chatbot Was Slow: Five Sequential Hops
          </h2>
        </div>

        <p>
          The slow chat replies were not about API rate limits or the model. Reading the production container logs during benchmarking showed what every single message paid for, one step after another:
        </p>

        <div className="p-6 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 my-6">
          <ol className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300 list-decimal list-inside m-0">
            <li>Content moderation call (blocking, before anything else)</li>
            <li>Embed the user query</li>
            <li>
              External Cohere rerank call (<strong>up to 7.9 seconds</strong> on a single request)
            </li>
            <li>Hidden non-streaming LLM call inside LlamaIndex to synthesize an answer</li>
            <li>A second LLM call from the agent framework wrapping that answer</li>
          </ol>
        </div>

        <p>
          I replaced the chain with a direct, parallel fast path: moderation and vector retrieval run concurrently, conversation history comes straight from Postgres, and a single streaming LLM call returns tokens as they are generated.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
          <div className="p-6 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between mb-3 border-b border-stone-200 dark:border-stone-800 pb-2">
              <span className="font-mono text-xs text-rose-600 dark:text-rose-400 font-bold uppercase tracking-wider">
                [ Before ]
              </span>
              <span className="font-mono text-[10px] text-stone-500 uppercase">Sequential</span>
            </div>
            <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 mb-3 m-0">
              Agent framework + rerank chain
            </h3>
            <ul className="text-sm text-stone-600 dark:text-stone-400 space-y-2 list-disc list-inside m-0">
              <li>Five network hops, one after another</li>
              <li>Two LLM calls per message</li>
              <li>Third-party rerank in the critical path</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between mb-3 border-b border-stone-200 dark:border-stone-800 pb-2">
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">
                [ After ]
              </span>
              <span className="font-mono text-[10px] text-stone-500 uppercase">Parallel + Stream</span>
            </div>
            <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 mb-3 m-0">
              Direct parallel RAG
            </h3>
            <ul className="text-sm text-stone-600 dark:text-stone-400 space-y-2 list-disc list-inside m-0">
              <li>
                <code className="font-mono text-xs">asyncio.gather()</code> for moderation + retrieval
              </li>
              <li>One streaming LLM call</li>
              <li>Session history read from Postgres</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 04 */}
      <section id="benchmarks" className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <span className="font-mono text-sm text-primary dark:text-primary-light font-bold">04.</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 dark:text-stone-100 m-0">
            Measured Results: Faster, and Still Accurate
          </h2>
        </div>

        <p>
          To keep the comparison fair, both systems indexed the <strong>exact same 20 documentation pages</strong> from <ExtLink href="https://fastapi.tiangolo.com"><code className={CODE_CLASS}>fastapi.tiangolo.com</code></ExtLink>, used the <strong>same chat model</strong>, and answered the <strong>same three questions</strong>.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 bg-surface-light dark:bg-surface-dark shadow-sm my-6">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-subtle-light dark:bg-subtle-dark border-b border-stone-200 dark:border-stone-800 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <th className="py-3.5 px-4 font-semibold">Metric</th>
                <th className="py-3.5 px-4 font-semibold">Before (VPS)</th>
                <th className="py-3.5 px-4 font-semibold">After (AWS)</th>
                <th className="py-3.5 px-4 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
              <tr>
                <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Cold ingestion (20 pages)</td>
                <td className="py-3 px-4 font-mono text-xs">75.5s</td>
                <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">47.0s</td>
                <td className="py-3 px-4 text-xs"><strong>1.61× faster</strong></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Chromium usage</td>
                <td className="py-3 px-4 font-mono text-xs">100% of pages</td>
                <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">0% of pages</td>
                <td className="py-3 px-4 text-xs">Static docs never need a browser</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Re-crawl, nothing changed</td>
                <td className="py-3 px-4 font-mono text-xs">53.4s</td>
                <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">12.4s</td>
                <td className="py-3 px-4 text-xs"><strong>4.30× faster</strong>, 20/20 pages skipped, no re-embedding cost</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Chat, time to first token (warm)</td>
                <td className="py-3 px-4 font-mono text-xs">10.4s</td>
                <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">2.6s</td>
                <td className="py-3 px-4 text-xs"><strong>4.04× faster</strong></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Chat, full reply (warm)</td>
                <td className="py-3 px-4 font-mono text-xs">12.6s</td>
                <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">6.4s</td>
                <td className="py-3 px-4 text-xs"><strong>1.95× faster</strong></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">URL discovery (158 URLs)</td>
                <td className="py-3 px-4 font-mono text-xs">3.1s</td>
                <td className="py-3 px-4 font-mono text-xs">12.0s</td>
                <td className="py-3 px-4 text-xs">Slower: queue hop + Lambda cold start</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          That last row is the honest trade-off: serverless adds a queue hop and a cold start to small, one-off jobs. It pays back as soon as work gets parallel or repetitive.
        </p>

        {/* Accuracy check */}
        <div className="p-6 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 space-y-3">
          <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 m-0">
            Latency means nothing without accuracy
          </h3>
          <p className="text-sm text-stone-700 dark:text-stone-300 m-0">
            Both systems answered the first two questions correctly. The third question tested conversation memory: <em>&ldquo;Summarize both of those in two short bullet points.&rdquo;</em>
          </p>
          <ul className="text-sm text-stone-700 dark:text-stone-300 space-y-1.5 list-disc list-inside m-0">
            <li>
              <strong>New system:</strong> summarized <em>both</em> earlier topics (path parameters and Pydantic validation) from the Postgres session history.
            </li>
            <li>
              <strong>Old system:</strong> dropped the first topic and wrote both bullets about Pydantic.
            </li>
          </ul>
          <p className="text-xs text-stone-500 dark:text-stone-400 italic m-0 pt-2 border-t border-stone-200 dark:border-stone-800">
            This is a small directional check on well-known public docs, not a formal evaluation. Faithfulness scoring on a private corpus is the next step.
          </p>
        </div>
      </section>

      {/* SECTION 05 */}
      <section id="cost-and-reflection" className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <span className="font-mono text-sm text-primary dark:text-primary-light font-bold">05.</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 dark:text-stone-100 m-0">
            The Bill, and What I Took Away
          </h2>
        </div>

        <p>
          After deploying the stack, running end-to-end tests, and finishing every benchmark, I paused the NAT instance and pulled the AWS Cost Explorer numbers for December 1–23:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
          {[
            { label: 'Total AWS bill', value: '$0.1453' },
            { label: 'Aurora (the largest line)', value: '$0.1143' },
            { label: 'Idle compute (Lambda)', value: '$0' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-subtle-light dark:bg-surface-dark border border-stone-200 dark:border-stone-800 text-center"
            >
              <div className="text-xl sm:text-2xl font-display font-bold text-primary dark:text-primary-light">
                {stat.value}
              </div>
              <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <p>
          Faster ingestion, cheaper re-crawls, a chat that starts answering in under three seconds, and a near-zero idle bill, all measured end to end.
        </p>

        <blockquote className="border-l-4 border-primary pl-6 py-3 italic font-display text-xl text-stone-700 dark:text-stone-300 my-6 bg-primary/5">
          &ldquo;A certification proves you can read the map. Taking a real system apart, measuring it, and shipping the replacement is how you learn the terrain.&rdquo;
        </blockquote>
      </section>
    </>
  );
}
