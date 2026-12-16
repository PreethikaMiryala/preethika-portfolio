import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Intro } from "@/components/sections/internship/Intro";
import { JourneyIndex } from "@/components/sections/internship/JourneyIndex";
import { CompanyPlatforms } from "@/components/sections/internship/CompanyPlatforms";
import { Archive } from "@/components/sections/internship/Archive";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Certification } from "@/components/sections/Certification";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Intro />
        <JourneyIndex />
        <CompanyPlatforms />
        <Archive />
        <Skills />
        <Projects />
        <Education />
        <Certification />
        <Contact />
      </main>
    </>
  );
}
