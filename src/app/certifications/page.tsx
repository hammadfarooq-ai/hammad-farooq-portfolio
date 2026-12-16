import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { archive, certificates, totalCredentials } from "@/content/credentials";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CertificateGallery } from "@/components/certificate-gallery";

const description = `${certificates.length} featured certificates and ${archive.length} further courses in AI, machine learning and data science — each linked to the original and to the issuer's verification page.`;

export const metadata: Metadata = {
  title: "Certifications",
  description,
  alternates: { canonical: "/certifications/" },
  openGraph: { title: `Certifications · ${site.name}`, description, url: "/certifications/" },
  twitter: { card: "summary_large_image", title: `Certifications · ${site.name}`, description },
};

export default function CertificationsPage() {
  return (
    <>
      <SiteHeader home={false} />
      <main id="main" tabIndex={-1} className="outline-none">
        <div className="shell pb-24 pt-28 md:pb-32 md:pt-36">
          <nav aria-label="Breadcrumb">
            <Link href="/#credentials" className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Back to portfolio
            </Link>
          </nav>

          <header className="mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3">
                <span className="label-num">(07)</span>
                <span className="label">Certifications</span>
              </p>
              <h1 className="display mt-6 text-[clamp(2.8rem,7vw,6rem)] text-fg">
                Learning, <span className="serif-accent text-accent">verified.</span>
              </h1>
              <p className="lead mt-5 max-w-[38rem]">
                The certificates most relevant to AI and data work. Open any one to see the original and verify it with the
                issuer.
              </p>
            </div>
            <p className="flex shrink-0 items-baseline gap-3">
              <span className="display text-[3.5rem] text-fg md:text-[4.5rem]">{totalCredentials}</span>
              <span className="max-w-[8rem] text-[0.82rem] leading-snug text-muted">certificates earned since 2023</span>
            </p>
          </header>

          <div className="mt-12 md:mt-16">
            <CertificateGallery />
          </div>
        </div>
      </main>
      <SiteFooter home={false} />
    </>
  );
}
