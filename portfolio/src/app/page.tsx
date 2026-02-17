import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import AIProjects from "@/components/sections/AIProjects";
import CloudArchitecture from "@/components/sections/CloudArchitecture";
import TechStack from "@/components/sections/TechStack";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <AIProjects />
      <CloudArchitecture />
      <TechStack />
      <Experience />
      <Contact />
    </>
  );
}
