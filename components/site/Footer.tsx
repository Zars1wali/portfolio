import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { profile } from "@/lib/profile";

const PAGES = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/lab", label: "Lab" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <p className="footer__statement">
            The numbers on this site name their source.{" "}
            <em>If one doesn&apos;t, tell me and I&apos;ll fix it.</em>
          </p>

          <nav className="footer__col" aria-label="Pages">
            <span className="label">Pages</span>
            {PAGES.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
          </nav>

          <div className="footer__col">
            <span className="label">Elsewhere</span>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub <Arrow />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <Arrow />
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.links.resume}>Résumé PDF</a>
          </div>
        </div>

        <div className="footer__base">
          <span>
            © {new Date().getFullYear()} {profile.name}, {profile.location}
          </span>
          <span>
            Built with Next.js and MDX, self-hosted.{" "}
            <a href="/.well-known/security.txt">security.txt</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
