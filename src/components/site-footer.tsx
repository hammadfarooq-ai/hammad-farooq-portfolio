import Link from "next/link";
import { nav, site } from "@/content/site";
import { Avatar } from "./avatar";
import { BackToTop } from "./back-to-top";
import { SocialIcons } from "./social-icons";

export function SiteFooter({ home = true }: { home?: boolean }) {
  const href = (h: string) => (home ? h : `/${h}`);
  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="shell flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <Avatar size={48} />
          <div>
            <p className="font-display text-lg font-semibold tracking-[-0.03em] text-fg">{site.name}</p>
            <a href={`mailto:${site.email}`} className="text-[0.92rem] text-muted hover:text-accent">
              {site.email}
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="max-w-[26rem]">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.92rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={href(n.href)} className="text-fg-2 hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={href("#expertise")} className="text-fg-2 hover:text-accent">
                Skills
              </a>
            </li>
            <li>
              <Link href="/research/" className="text-fg-2 hover:text-accent">
                All research
              </Link>
            </li>
            <li>
              <Link href="/certifications/" className="text-fg-2 hover:text-accent">
                All certificates
              </Link>
            </li>
            <li>
              <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="text-fg-2 hover:text-accent">
                Résumé
              </a>
            </li>
          </ul>
        </nav>

        <SocialIcons />
      </div>

      <div className="border-t border-line">
        <div className="shell flex items-center justify-between gap-4 py-4 text-[0.82rem] text-muted">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
