import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Motto } from "@/components/motto";
import { Work } from "@/components/work";

/** nylogit.com: one page for now, each part its own section so it can grow into pages later. */
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Work />
        <Motto />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
