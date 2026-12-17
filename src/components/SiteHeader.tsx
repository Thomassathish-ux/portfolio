import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useStickyNav } from "@/hooks/use-sticky-nav";
import resumePdf from "@/assets/Images/Thomas_Sathish_Designer.pdf?url";

type SiteHeaderProps = {
  activePage?: "home" | "skills" | "case-studies";
};

export function SiteHeader({ activePage }: SiteHeaderProps) {
  const { navRef, navSticky } = useStickyNav();
  const [caseStudiesOpen, setCaseStudiesOpen] = useState(false);
  const caseStudiesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!caseStudiesOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !caseStudiesRef.current?.contains(event.target)) {
        setCaseStudiesOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setCaseStudiesOpen(false);
      caseStudiesRef.current?.querySelector("button")?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [caseStudiesOpen]);

  const navigation = (
    <nav
      aria-label="Primary navigation"
      className={`hero-editorial-nav ${navSticky ? "fixed top-4 left-1/2 z-[1000] -translate-x-1/2 shadow-[0_12px_40px_oklch(0_0_0/0.6)]" : ""}`}
    >
      <Link to="/" aria-current={activePage === "home" ? "page" : undefined}>Home</Link>
      <Link to="/skills" aria-current={activePage === "skills" ? "page" : undefined}>Skills</Link>
      <div className="hero-editorial-nav-dropdown" ref={caseStudiesRef}>
        <button
          type="button"
          className="hero-editorial-nav-dropdown-trigger"
          aria-expanded={caseStudiesOpen}
          aria-controls="case-studies-menu"
          onClick={() => setCaseStudiesOpen((open) => !open)}
        >
          Case Studies
          <ChevronDown aria-hidden="true" className="size-3 transition-transform duration-200" />
        </button>
        {caseStudiesOpen && (
          <div id="case-studies-menu" className="hero-editorial-nav-dropdown-menu">
            <Link to="/ux-architecture" onClick={() => setCaseStudiesOpen(false)}>UX Architecture</Link>
            <Link to="/product-and-saas-ui-design" onClick={() => setCaseStudiesOpen(false)}>Product &amp; SaaS UI Design</Link>
            <Link to="/visual-graphic-design" onClick={() => setCaseStudiesOpen(false)}>Visual Graphic Design</Link>
          </div>
        )}
      </div>
      <a href="#newsletter">Contact</a>
    </nav>
  );

  return (
    <header className="hero-editorial-header">
      <Link to="/" className="hero-editorial-brand" aria-label="Thomas Sathish, home">
        <span>THOMAS SATHISH</span>
        <small>Immediate Joiner &amp; Willing to Relocate</small>
      </Link>
      <div ref={navRef} className="hero-editorial-nav-anchor">
        {navSticky && typeof document !== "undefined"
          ? createPortal(navigation, document.body)
          : navigation}
      </div>
      <div className="hero-editorial-actions">
        <a
          href={resumePdf}
          download="Thomas_Sathish_Designer.pdf"
          className="hero-editorial-resume"
          aria-label="Download resume"
          title="Download resume"
        >
          <FileText aria-hidden="true" className="size-4" />
        </a>
        <a href="mailto:thomassathishuiux@gmail.com" className="hero-editorial-cta">
          Hire me <ArrowUpRight className="size-4" />
        </a>
      </div>
    </header>
  );
}
