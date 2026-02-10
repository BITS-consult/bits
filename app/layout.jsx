import './globals.css';
import Navbar from './components/Navbar/index';
import Footer from './components/Footer/index';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"



const SITE_URL = 'https://bostoninfotechsolutions.com/';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BITS - Boston Information Technology',
    template: '%s | BITS',
  },
  description: 'BITS Boston Information Technology is an AWS and web development services company. We offer AWS cloud solutions, DevOps, web development, and custom IT services for businesses of all sizes.',
  keywords: ['AWS consulting', 'cloud solutions', 'web development', 'IT consulting', 'DevOps', 'cybersecurity', 'cloud migration', 'managed IT services', 'Boston Information Technology', 'BITS'],
  authors: [{ name: 'BITS - Boston Information Technology', url: SITE_URL }],
  creator: 'BITS',
  publisher: 'BITS',
  icons: { icon: '/favicon.png' },
  openGraph: {
    title: 'BITS - Boston Information Technology',
    description: 'BITS Boston Information Technology: AWS and web development services. Cloud solutions, DevOps, and custom web applications.',
    url: SITE_URL,
    siteName: 'BITS',
    images: [
      { url: '/og-image.png', width: 1200, height: 630, alt: 'BITS - Boston Information Technology' },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BITS - Boston Information Technology',
    description: 'BITS Boston Information Technology: AWS and web development services.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE_URL },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0066FF" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="referrer" content="origin-when-cross-origin" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={SITE_URL} />
        <link rel="alternate" href={SITE_URL} hrefLang="en" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "name": "BITS - Boston Information Technology",
                  "url": SITE_URL,
                  "logo": `${SITE_URL}/favicon.png`,
                  "description": "BITS Boston Information Technology is an AWS and web development services company offering cloud solutions, DevOps, and custom web applications.",
                  "sameAs": [
                    "https://www.linkedin.com/company/#/",
                    "https://www.facebook.com/#",
                    "https://x.com/#"
                  ]
                },
                {
                  "@type": "WebSite",
                  "name": "BITS - Boston Information Technology",
                  "url": SITE_URL,
                  "description": "BITS provides AWS cloud solutions, web development, DevOps, and custom IT consulting services for businesses across industries.",
                  "publisher": { "@type": "Organization", "name": "BITS", "url": SITE_URL },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": { "@type": "EntryPoint", "urlTemplate": `${SITE_URL}/blog?q={search_term_string}` },
                    "query-input": "required name=search_term_string"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <Analytics/>
      <SpeedInsights/>
      <body>
        <Navbar />
        <div className='w-screen overflow-x-hidden'>
          {children}
        </div>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </body>
    </html>
  )
}
