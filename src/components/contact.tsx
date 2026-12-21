import { ArrowUpRight, CalendarDays, FileText, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./reveal";
import { SocialIcons } from "./social-icons";

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: CalendarDays, label: "Book a call", value: "30-minute intro on Calendly", href: site.links.calendly, external: true },
  { icon: MessageCircle, label: "WhatsApp", value: "Message Hammad Farooq on WhatsApp", href: site.links.whatsapp, external: true },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: FileText, label: "For recruiters", value: "View résumé", href: site.resume.href, external: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line bg-bg-2 section">
      <div className="shell grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <Reveal className="min-w-0 lg:col-span-5">
          <p className="flex items-center gap-3">
            <span className="label-num">(10)</span>
            <span className="label">Contact</span>
          </p>
          <h2 id="contact-title" className="display mt-3 text-[clamp(2.5rem,5vw,4.25rem)] !leading-[0.98] text-fg">
            Let’s work <span className="serif-accent text-accent">together.</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Hiring for a remote AI/ML role, need an AI consultant or automation built, or want to work together on AI safety or
            reasoning research? Tell me a little about it and I’ll get back to you.
          </p>

          <ul className="mt-6 border-t border-line">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-2 border-b border-line">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-w-0 flex-1 items-center gap-3.5 py-3"
                >
                  <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-[0.76rem] leading-tight text-muted">{label}</span>
                    <span className="block font-medium leading-snug text-fg group-hover:text-accent">{value}</span>
                  </span>
                  {external && <ArrowUpRight className="ml-auto size-4 shrink-0 text-faint" aria-hidden />}
                </a>
                {label === "Email" && <CopyEmail email={site.email} />}
              </li>
            ))}
          </ul>
          <SocialIcons className="mt-6" />
        </Reveal>

        <Reveal className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
