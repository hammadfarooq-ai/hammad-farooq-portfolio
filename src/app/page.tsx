import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Paths } from "@/components/paths";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Expertise } from "@/components/expertise";
import { Achievements } from "@/components/achievements";
import { Credentials } from "@/components/credentials";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Paths />
        <Services />
        <Work />
        <Experience />
        <Expertise />
        <Achievements />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
