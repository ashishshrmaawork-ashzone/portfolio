"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteChrome({ children }: Readonly<{ children: React.ReactNode }>) {
  const isHomepage = useSelectedLayoutSegment() === null;

  return (
    <>
      <SiteHeader key={isHomepage ? "home" : "inner"} isHomepage={isHomepage} />
      {children}
      <SiteFooter className={isHomepage ? "rn-footer-area rn-section-gap section-separator" : undefined} />
    </>
  );
}
