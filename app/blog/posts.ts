export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  tags: string[];
  excerpt: string;
  featured?: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'rearchitecting-sitebotic-aws-serverless',
    slug: 'rearchitecting-sitebotic-aws-serverless',
    title: 'From a 16 GB Monolith to a $0.15 AWS Staging Bill: Re-Architecting SiteBotic After AWS SAA-C03',
    subtitle: 'How replacing a single-VPS crawl-and-chat monolith with tiered AWS serverless ingestion and a direct parallel RAG path made re-crawls 4.3× faster and cut warm chat time-to-first-token by 4×.',
    date: 'December 22, 2026',
    readTime: '7 min read',
    author: 'Thong Truong',
    category: 'Cloud & AI Systems Architecture',
    tags: ['AWS SAA-C03', 'Serverless', 'RAG Architecture', 'FinOps', 'SiteBotic'],
    excerpt: 'After earning AWS SAA-C03, I wanted to prove the architecture on a real production AI app instead of a toy demo. Here is the migration of SiteBotic from a 16 GB VPS to AWS serverless, with an interactive architecture diagram, measured before/after benchmarks, and a $0.15 bill.',
    featured: true,
  },
  {
    id: 'the-detective-vs-the-blacksmith',
    slug: 'the-detective-vs-the-blacksmith',
    title: 'The Detective vs. The Blacksmith: Demystifying Data Science vs. Artificial Intelligence',
    subtitle: 'Why Data Science welcomes diverse professions to investigate domain mysteries horizontally, while Artificial Intelligence demands core CS/IT engineering to forge the machine vertically.',
    date: 'September 5, 2026',
    readTime: '10 min read',
    author: 'Thong Truong',
    category: 'Disciplines & Systems Thinking',
    tags: ['Data Science', 'Artificial Intelligence', 'Computer Science', 'Systems Architecture', 'Mental Models'],
    excerpt: 'Ever notice how Data Science job postings welcome economists and biologists, while AI roles demand deep CS/IT engineering foundations? It is not arbitrary HR gatekeeping. They represent two perpendicular axes of technical intellect: The Detective vs. The Blacksmith.',
    featured: false,
  },
  {
    id: 'learning-ai-changed-how-i-see-software-industry',
    slug: 'learning-ai-changed-how-i-see-software-industry',
    title: 'I Started Learning AI. I Didn\'t Expect It to Change How I See the Software Industry.',
    subtitle: 'A reflection on the value spectrum of IT - from commodity code to enterprise solutions - and why AI is shifting the center of gravity toward architecture, systems, and outcomes.',
    date: 'August 12, 2026',
    readTime: '9 min read',
    author: 'Thong Truong',
    category: 'Industry & Architecture Strategy',
    tags: ['Enterprise AI', 'Software Engineering', 'AI Architecture', 'Industry Strategy', 'Career Trajectory'],
    excerpt: 'When I first enrolled in AIO 2026, my goal was purely technical: master the math and train models from scratch. But diving into AI made me see the software industry through a completely new lens - understanding why selling developer hours is being commoditized and where true value is moving.',
    featured: false,
  },
  {
    id: 'is-ai-engineering-just-api-plumbing',
    slug: 'is-ai-engineering-just-api-plumbing',
    title: 'Is AI Engineering Just API Plumbing? (Or: Where Does the Real CS Live?)',
    subtitle: 'A personal journey through confusion, abstraction layers, and trying to figure out where a software engineer actually belongs in the age of LLMs.',
    date: 'July 30, 2026',
    readTime: '8 min read',
    author: 'Thong Truong',
    category: 'AI & Systems Architecture',
    tags: ['AI Engineering', 'PyTorch', 'Pydantic AI', 'Systems Architecture', 'First Principles'],
    excerpt: 'To be completely honest, I spent months feeling skeptical about the AI hype. Aren\'t we all just calling external APIs and gluing JSON strings together? Here is how peeling back the abstraction layers changed my perspective.',
    featured: false,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug || post.id === slug);
}
