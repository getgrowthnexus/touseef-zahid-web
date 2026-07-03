import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import Story from "@/components/home/Story";
import Work from "@/components/home/Work";
import Worldwide from "@/components/home/Worldwide";
import Services from "@/components/home/Services";
import Now from "@/components/home/Now";
import Contact from "@/components/home/Contact";

/* The story arc: arrival (Hero) → point of view (Manifesto) → origin
   (Story) → proof (Work) → reach (Worldwide) → offer (Services) →
   present (Now) → invitation (Contact). */
export default function Home() {
  return (
    <main>
      <Hero />
      <Manifesto />
      <Story />
      <Work />
      <Worldwide />
      <Services />
      <Now />
      <Contact />
    </main>
  );
}
