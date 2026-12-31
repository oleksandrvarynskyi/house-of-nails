import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";

export default function Home() {
  return (
    <main id="home">
      <Hero />
      <About />
      <Services />
      <Team />
    </main>
  );
}
