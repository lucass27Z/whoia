import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AccountPanel } from "@/components/sections/AccountPanel";
import { Builders } from "@/components/sections/Builders";
import { Catalog } from "@/components/sections/Catalog";
import { ConsentDemo } from "@/components/sections/ConsentDemo";
import { Enterprise } from "@/components/sections/Enterprise";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Pillars } from "@/components/sections/Pillars";
import { Problem } from "@/components/sections/Problem";
import { Testimonials } from "@/components/sections/Testimonials";
import { Trust } from "@/components/sections/Trust";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Problem />
        <Pillars />
        <AccountPanel />
        <Builders />
        <ConsentDemo />
        <Trust />
        <Catalog />
        <Testimonials />
        <Enterprise />
        <Manifesto />
      </main>
      <Footer />
    </>
  );
}
