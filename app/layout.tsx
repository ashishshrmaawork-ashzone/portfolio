
import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { Analytics } from "@vercel/analytics/next";

const fallbackMetadata: Metadata = {
  metadataBase: new URL("https://ashishshrmaa.vercel.app"),

  title: {
    default: "Ashish Portfolio | Ashish Sharma",
    template: "%s | Ashish Portfolio",
  },

  applicationName: "Ashish Portfolio",

  authors: [{ name: "Ashish Sharma" }],

  creator: "Ashish Sharma",

  publisher: "Ashish Portfolio",

  description:
    "Welcome to Ashish Portfolio. Ashish Sharma is a Full Stack Developer specializing in PHP, WordPress, JavaScript, React and Next.js. Explore projects, services and web solutions.",

  keywords: [
    "Ashish Sharma",
    "Ashish Portfolio",
    "Full Stack Developer",
    "Web Developer",
    "PHP Developer",
    "WordPress Developer",
    "React Developer",
    "Next.js Developer",
    "Web Solutions Expert",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ashishshrmaa.vercel.app",
    siteName: "Ashish Portfolio",
    title: "Ashish Portfolio | Ashish Sharma",
    description:
      "Ashish Sharma - Full Stack Developer & Web Solutions Expert. Explore my projects, skills and services.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ashish Portfolio | Ashish Sharma",
    description:
      "Full Stack Developer & Web Solutions Expert. Explore Ashish Sharma's portfolio, projects and services.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      { url: "/assets/images/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
  },
};

export const metadata: Metadata = fallbackMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/aos.css" />
        <link rel="stylesheet" href="/assets/css/feature.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/assets/css/owl.theme.default.min.css" />
        <link rel="stylesheet" href="/assets/css/portfolio-refresh.css" />
        <link rel="stylesheet" href="/assets/css/site-layout.css" />
        <link rel="stylesheet" href="/assets/css/project-details.css" />
        <link rel="stylesheet" href="/assets/css/blog.css" />
        <link rel="stylesheet" href="/assets/css/project-gallery.css" />
        <link rel="stylesheet" href="/assets/css/react-portfolio.css" />
      </head>

      <body className="template-color-1 spybody white-version">
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
      </body>
    </html>
  );
}
