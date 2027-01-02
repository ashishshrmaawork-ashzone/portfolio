import { siteUrl } from "@/lib/seo";

import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";

import type { Metadata } from "next";



const fallbackMetadata: Metadata = {

   verification: {
    google: "HLIdCtVbGf34WsE1D-LoT0ydMv24YQpwIrUP0BLOiVw",
  },
  metadataBase: new URL(siteUrl),

  title: "Ashish Sharma | Full Stack Developer",

  applicationName: "Ashish",

  authors: [{ name: "Ashish Sharma" }],

  creator: "Ashish Sharma",

  publisher: "Ashish Sharma",

  description:
    "Ashish Sharma is a Full Stack Developer specializing in PHP, WordPress, JavaScript, React and Next.js. Explore projects, services and web solutions.",

  keywords: [
    "Ashish Sharma",
    "Ashish Sharma Portfolio",
    "Full Stack Developer",
    "Web Developer",
    "PHP Developer",
    "WordPress Developer",
    "React Developer",
    "Next.js Developer",
    "Web Solutions Expert",
  ],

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
      </body>
    </html>
  );
}
