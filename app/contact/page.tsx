import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import CopyEmail from "@/components/ui/CopyEmail";
import Page from "@/components/site/Page";
import { profile } from "@/lib/profile";

const description = "Email, LinkedIn and GitHub for Umer Wali, AI engineer in Abbottabad, Pakistan.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Umer Wali", description },
};

export default function ContactPage() {
  return (
    <Page>
      <section className="section section--screen" style={{ borderTop: 0, justifyContent: "center" }} aria-labelledby="contact-title">
        <div className="wrap close">
          <div>
            <p className="eyebrow" style={{ marginBottom: 20 }}>Contact</p>
            <h1 id="contact-title" className="close__title">
              Email is the fastest way <em>to reach me.</em>
            </h1>
            <p className="lead" style={{ marginTop: 24, maxWidth: "30em" }}>
              For AI engineering roles, contract work, or a question about anything on this
              site. I am based in {profile.location}.
            </p>
          </div>
          <div className="contact-list">
            <CopyEmail email={profile.email} />
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="label">LinkedIn</span>
              <b>umer-wali</b>
              <Arrow />
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              <span className="label">GitHub</span>
              <b>Zars1wali</b>
              <Arrow />
            </a>
            <Link href="/resume">
              <span className="label">Résumé</span>
              <b>Read it or download the PDF</b>
              <Arrow dir="right" />
            </Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
