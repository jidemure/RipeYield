import type { Metadata } from 'next';
import Script from 'next/script';
import { Geist, Nothing_You_Could_Do } from 'next/font/google';
import { BUSINESS } from '@/lib/ripeyield-data';
import { buildGlobalGraphSchema, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import './globals.css';

const geist = Geist({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const nothingYouCouldDo = Nothing_You_Could_Do({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-nothing-you-could-do',
  display: 'swap',
});

const SITE_TITLE = 'Ripeyield | Websites & Automation for Home Services';
const SITE_DESCRIPTION =
  'Fixed-price contractor websites, Google Ads landing pages, sales funnels, AI call assistants, and missed-call text-back for US home service businesses.';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_TITLE,
    template: `%s | ${BUSINESS.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.owner }],
  creator: BUSINESS.owner,
  publisher: BUSINESS.name,
  keywords: [
    'home service web design',
    'fixed price contractor website',
    'HVAC website design',
    'plumber website design',
    'roofing website design',
    'landing page design for home services',
    'contractor sales funnel',
    'missed call text back for contractors',
    'AI receptionist for home services',
    'workflow automation for contractors',
    'Ripeyield',
    'Joel Oris',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: BUSINESS.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/venture.jpg',
        alt: 'Ripeyield websites, landing pages, funnels, web apps, and automation for US home service businesses',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/images/venture.jpg'],
  },
  icons: {
    icon: '/assets/aistudio/RipeYield_Favicon_a5c7c2a4.png',
    shortcut: '/assets/aistudio/RipeYield_Favicon_a5c7c2a4.png',
    apple: '/assets/aistudio/RipeYield_Favicon_a5c7c2a4.png',
  },
};

const themeInitScript = `try{var saved=localStorage.getItem('ripeyield-theme');if(saved==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${nothingYouCouldDo.variable}`}
      suppressHydrationWarning
    >
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Script id="ripeyield-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <JsonLd data={buildGlobalGraphSchema()} />
        {children}
      </body>
    </html>
  );
}
