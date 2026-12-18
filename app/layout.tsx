import type { Metadata } from 'next';
import { Inter, Newsreader, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  title: 'Thong Truong | AI Engineer',
  description:
    'AI Engineer building production AI systems — combining machine learning foundations with resilient backend and cloud architecture.',
  keywords: [
    'AI Engineer',
    'Software Engineer',
    'AWS Certified Solutions Architect',
    'AWS',
    'Cloud Architecture',
    'Machine Learning',
    'Deep Learning',
    'GenAI',
    'Production AI',
    'RAG',
    'Computer Vision',
    'NLP',
    'AI Systems',
    'Thong Truong',
  ],
  authors: [{ name: 'Thong Truong' }],
  creator: 'Thong Truong',
  openGraph: {
    title: 'Thong Truong | AI Engineer',
    description:
      'AI Engineer building production AI systems — combining machine learning foundations with resilient backend and cloud architecture.',
    url: 'https://thongtruong.com',
    siteName: 'Thong Truong',
    images: [
      {
        url: 'https://thongtruong.com/profile.jpg',
        width: 400,
        height: 533,
        alt: 'Thong Truong — AI Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thong Truong | AI Engineer',
    description:
      'AI Engineer building production AI systems — combining machine learning foundations with resilient backend and cloud architecture.',
    images: ['https://thongtruong.com/profile.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Thong Truong",
              "jobTitle": "AI Engineer",
              "description":
                "AI Engineer building production AI systems — combining machine learning foundations with resilient backend and cloud architecture.",
              "url": "https://thongtruong.com",
              "sameAs": [
                "https://github.com/AIVIETNAM-AIO-TruongHoangThong",
                "https://www.linkedin.com/in/thongtr/"
              ],
              "knowsAbout": [
                "AI Engineering",
                "Software Engineering",
                "Machine Learning",
                "Deep Learning",
                "GenAI",
                "RAG Systems",
                "Computer Vision",
                "NLP",
                "Cloud Architecture",
                "Amazon Web Services (AWS)"
              ],
              "hasCredential": [
                {
                  "@type": "EducationalOccupationalCredential",
                  "name": "AWS Certified Solutions Architect - Associate",
                  "credentialCategory": "certification",
                  "recognizedBy": {
                    "@type": "Organization",
                    "name": "Amazon Web Services (AWS)"
                  },
                  "dateCreated": "2026-12-16",
                  "expires": "2029-12-16",
                  "identifier": "d01693cef25c4023a988848f29cfa862",
                  "url": "https://aws.amazon.com/verification"
                }
              ],
              "hasOccupation": {
                "@type": "Occupation",
                "name": "AI Engineer",
                "occupationalCategory": "Engineering"
              }
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
