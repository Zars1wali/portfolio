"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Arrow from "@/components/ui/Arrow";

export interface NavProject {
  slug: string;
  title: string;
  tagline: string;
  tone: "live" | "building" | "done";
}

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/lab", label: "Lab" },
  { href: "/resume", label: "Résumé" },
] as const;

const TONE_CLASS = { live: "dot", building: "dot dot--building", done: "dot dot--done" } as const;

export default function Header({
  projects,
  email,
}: {
  projects: NavProject[];
  email: string;
}) {
  const pathname = usePathname();
  const [panelOpen, setPanelOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const workButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const menuId = useId();

  // Close everything when the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanelOpen(false);
    setMenuOpen(false);
  }

  // Escape closes the open layer and hands focus back to its button.
  useEffect(() => {
    if (!panelOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (panelOpen) workButtonRef.current?.focus();
      setPanelOpen(false);
      setMenuOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [panelOpen, menuOpen]);

  // The phone menu covers the page, so the page behind it must not scroll.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const onWork = pathname.startsWith("/projects");

  return (
    <>
    <header className="nav" ref={headerRef}>
      <div className="wrap nav__in">
        <Link href="/" className="wordmark">
          Umer Wali <small>AI Engineer</small>
        </Link>

        <nav className="nav__links" aria-label="Main">
          <button
            ref={workButtonRef}
            type="button"
            className="nav__link"
            aria-expanded={panelOpen}
            aria-controls={panelId}
            data-active={onWork}
            onClick={() => setPanelOpen((open) => !open)}
          >
            Work
            <ChevronDown aria-hidden="true" />
          </button>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav__link"
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a className="btn btn--primary btn--sm nav__cta" href={`mailto:${email}`}>
            Email me
          </a>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div className="mega" id={panelId} data-open={panelOpen} inert={!panelOpen}>
        <div className="wrap mega__in">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="mega__item">
              <b>
                <i className={TONE_CLASS[project.tone]} aria-hidden="true" />
                {project.title}
              </b>
              <span>{project.tagline}</span>
              <Arrow />
            </Link>
          ))}
          <div className="mega__foot">
            <span className="label">{projects.length} projects, newest first</span>
            <Link href="/projects" className="btn btn--quiet btn--sm">
              See all work
              <Arrow dir="right" />
            </Link>
          </div>
        </div>
      </div>
    </header>

      {/* A sibling of the header, not a child: the header's backdrop blur would
          otherwise become the containing block for this fixed layer. */}
      <div className="menu" id={menuId} data-open={menuOpen}>
        <Link className="menu__link" href="/projects" aria-current={onWork ? "page" : undefined}>
          Work <Arrow dir="right" />
        </Link>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            className="menu__link"
            href={link.href}
            aria-current={pathname.startsWith(link.href) ? "page" : undefined}
          >
            {link.label} <Arrow dir="right" />
          </Link>
        ))}
        <Link
          className="menu__link"
          href="/contact"
          aria-current={pathname.startsWith("/contact") ? "page" : undefined}
        >
          Contact <Arrow dir="right" />
        </Link>
        <div className="menu__foot">
          <a className="btn btn--primary" href={`mailto:${email}`}>
            Email me
          </a>
          <a className="btn btn--quiet" href="/resume.pdf">
            Download résumé
          </a>
        </div>
      </div>
    </>
  );
}
