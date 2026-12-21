import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Impact } from "@/components/impact";
import { Research } from "@/components/research";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Expertise } from "@/components/expertise";
import { Credentials } from "@/components/credentials";
import { Reviews } from "@/components/reviews";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Impact />
        <Work />
        <Research />
        <Services />
        <Experience />
        <Expertise />
        <Credentials />
        <Reviews />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
