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
  metadataBase: new URL('https://thongtruong.com'),
  title: {
    default: 'Thong Truong | Software, Data & Applied AI Engineer',
    template: '%s | Thong Truong',
  },
  description:
    'Software engineer and AWS Certified Solutions Architect – Associate (SAA-C03) building high-concurrency platforms, open data lakehouses, and production RAG/AI systems.',
  keywords: [
    'Thong Truong',
    'Truong Hoang Thong',
    'Software Engineer',
    'AI Engineer',
    'Data Engineer',
    'AWS Certified Solutions Architect',
    'SAA-C03',
    'Cloud Architecture',
    'Distributed Systems',
    'Apache Iceberg',
    'PySpark',
    'RAG',
    'FastAPI',
    'Machine Learning',
    'AI VIET NAM',
    'AIO 2026',
  ],
  authors: [{ name: 'Thong Truong', url: 'https://thongtruong.com' }],
  creator: 'Thong Truong',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Thong Truong | Software, Data & Applied AI Engineer',
    description:
      'Software engineer and AWS Certified Solutions Architect – Associate (SAA-C03) building high-concurrency platforms, open data lakehouses, and production RAG/AI systems.',
    url: 'https://thongtruong.com/',
    siteName: 'Thong Truong',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Thong Truong — Software, Data & Applied AI Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thong Truong | Software, Data & Applied AI Engineer',
    description:
      'Software engineer and AWS Certified Solutions Architect – Associate (SAA-C03) building high-concurrency platforms, open data lakehouses, and production RAG/AI systems.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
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
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Truong Hoang Thong",
              "alternateName": "Thong Truong",
              "jobTitle": "Software, Data & Applied AI Engineer",
              "description":
                "Software engineer and AWS Certified Solutions Architect – Associate (SAA-C03) building high-concurrency platforms, open data lakehouses, and production RAG/AI systems.",
              "url": "https://thongtruong.com",
              "image": "https://thongtruong.com/profile.jpg",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Ho Chi Minh City",
                "addressCountry": "VN"
              },
              "sameAs": [
                "https://github.com/AIVIETNAM-AIO-TruongHoangThong",
                "https://www.linkedin.com/in/thongtr/"
              ],
              "alumniOf": [
                {
                  "@type": "CollegeOrUniversity",
                  "name": "University of Information Technology (UIT), VNU-HCM"
                },
                {
                  "@type": "CollegeOrUniversity",
                  "name": "University of Social Sciences and Humanities (USSH), VNU-HCM"
                }
              ],
              "knowsAbout": [
                "Software Engineering",
                "Cloud Architecture",
                "Amazon Web Services (AWS)",
                "Real-Time Distributed Systems",
                "Data Engineering",
                "Apache Iceberg",
                "PySpark",
                "Applied AI",
                "RAG Systems",
                "Machine Learning",
                "Computer Vision",
                "Time-Series Forecasting"
              ],
              "hasCredential": [
                {
                  "@type": "EducationalOccupationalCredential",
                  "name": "AWS Certified Solutions Architect - Associate (SAA-C03)",
                  "credentialCategory": "certification",
                  "recognizedBy": {
                    "@type": "Organization",
                    "name": "Amazon Web Services (AWS)"
                  },
                  "dateCreated": "2026-12-16",
                  "expires": "2029-12-16",
                  "identifier": "d01693cef25c4023a988848f29cfa862",
                  "url": "https://aws.amazon.com/verification"
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  "name": "AI VIET NAM - AIO 2026 Module 01 (Python for AI&DS)",
                  "credentialCategory": "certificate",
                  "recognizedBy": {
                    "@type": "Organization",
                    "name": "AI VIET NAM"
                  },
                  "identifier": "78243493",
                  "url": "https://lms.aivietnam.edu.vn/verification/accomplishments/78243493"
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  "name": "AI VIET NAM - AIO 2026 Module 02 (Maths for AI&DS)",
                  "credentialCategory": "certificate",
                  "recognizedBy": {
                    "@type": "Organization",
                    "name": "AI VIET NAM"
                  },
                  "identifier": "79530055",
                  "url": "https://lms.aivietnam.edu.vn/verification/accomplishments/79530055"
                }
              ],
              "hasOccupation": {
                "@type": "Occupation",
                "name": "Software, Data & Applied AI Engineer",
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
