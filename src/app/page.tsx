import Hero from "@/components/home/Hero";
import Ticker from "@/components/home/Ticker";
import About from "@/components/home/About";
import Numbers from "@/components/home/Numbers";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <About />
      <Numbers />
      <Services />
      <Work />
      <Contact />
    </main>
  );
}
