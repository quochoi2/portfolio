'use client';

import About from "@/components/sections/About/About";
import Contact from "@/components/sections/Contact/Contact";
import Hero from "@/components/sections/Hero/Hero";
import Projects from "@/components/sections/Projects/Projects";
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Home() {
  const homeAnimation = useScrollAnimation();
  const aboutAnimation = useScrollAnimation();
  const projectsAnimation = useScrollAnimation();
  const contactAnimation = useScrollAnimation();

  return (
    <div className="content-area">
      <section id="home" className="min-h-screen scroll-mt-20" ref={homeAnimation.ref}>
        <Hero shouldAnimate={homeAnimation.shouldAnimate} /> {/* 🎯 CHỈ 1 PROP */}
      </section>

      <section id="about" className="min-h-screen scroll-mt-20" ref={aboutAnimation.ref}>
        <About shouldAnimate={aboutAnimation.shouldAnimate} /> {/* 🎯 CHỈ 1 PROP */}
      </section>

      <section id="projects" className="min-h-screen scroll-mt-20" ref={projectsAnimation.ref}>
        <Projects shouldAnimate={projectsAnimation.shouldAnimate} /> {/* 🎯 CHỈ 1 PROP */}
      </section>

      <section id="contact" className="min-h-screen scroll-mt-20" ref={contactAnimation.ref}>
        <Contact shouldAnimate={contactAnimation.shouldAnimate} /> {/* 🎯 CHỈ 1 PROP */}
      </section>
    </div>
  );
}