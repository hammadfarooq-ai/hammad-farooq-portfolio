import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { archive, certificates, totalCredentials } from "@/content/credentials";
import { shareImage, site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CertificateGallery } from "@/components/certificate-gallery";

const description = `${certificates.length} featured certificates and ${archive.length} further courses in AI, machine learning and data science, most with the original certificate and an issuer verification link.`;

export const metadata: Metadata = {
  title: "Certifications",
  description,
  alternates: { canonical: "/certifications/" },
  openGraph: { title: `Certifications · ${site.name}`, description, url: "/certifications/", images: [shareImage] },
  twitter: { card: "summary_large_image", title: `Certifications · ${site.name}`, description, images: [shareImage] },
};

export default function CertificationsPage() {
  return (
    <>
      <SiteHeader home={false} />
      <main id="main" tabIndex={-1} className="outline-none">
        <div className="shell pb-16 pt-24 md:pb-24 md:pt-28">
          <nav aria-label="Breadcrumb">
            <Link href="/#credentials" className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Back to portfolio
            </Link>
          </nav>

          <header className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3">
                <span className="label-num">(08)</span>
                <span className="label">Certifications</span>
              </p>
              <h1 className="display mt-6 text-[clamp(2.5rem,5.5vw,4.5rem)] text-fg">
                Learning, <span className="serif-accent text-accent">verified.</span>
              </h1>
              <p className="lead mt-5 max-w-[38rem]">
                The certificates most relevant to AI and data work. Open any one to see the original and its
                credential details.
              </p>
            </div>
            <p className="flex shrink-0 items-baseline gap-3">
              <span className="display text-[3.5rem] text-fg md:text-[4.5rem]">{totalCredentials}</span>
              <span className="max-w-[8rem] text-[0.82rem] leading-snug text-muted">certificates earned since 2023</span>
            </p>
          </header>

          <div className="mt-10">
            <CertificateGallery />
          </div>
        </div>
      </main>
      <SiteFooter home={false} />
    </>
  );
}
