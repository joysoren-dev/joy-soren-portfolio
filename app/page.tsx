import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import InteractivePlayground from "@/components/interactive-playground";
import AboutJourney from "@/components/about-journey";
import SkillsMatrix from "@/components/skills-matrix";
import Projects from "@/components/projects";
import TerminalSection from "@/components/terminal-section";
import Blogs from "@/components/blogs";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-sky-500/30 selection:text-sky-900 dark:selection:text-sky-200">
      {/* Floating Frosted Glass Navbar */}
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* Section 1: Hero (Two-column motion hero with 3D tilt photo and orbit badges) */}
        <Hero />

        {/* Section 2: Interactive Playground (Ambient theme switchers & UI physics) */}
        <InteractivePlayground />

        {/* Section 3: About & Journey Bento Timeline */}
        <AboutJourney />

        {/* Section 4: Skills Matrix & GitHub Heatmap Graph */}
        <SkillsMatrix />

        {/* Section 5: Cinematic Featured Projects Showcase (Bazar Dor & Fit Log) */}
        <Projects />

        {/* Section 6: Terminal Emulator ("Meet Joy in CLI") */}
        <TerminalSection />

        {/* Section 7: Engineering & Growth Insights (Case Studies & Tech Articles) */}
        <Blogs />

        {/* Section 8: Testimonials Marquee Carousel */}
        <Testimonials />

        {/* Section 9: Conversion-Focused Contact Hub */}
        <Contact />
      </main>

      {/* Section 10: Polished Footer */}
      <Footer />
    </div>
  );
}
