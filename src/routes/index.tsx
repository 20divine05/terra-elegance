import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { IntroSequence } from "@/components/studio/IntroSequence";
import { CustomCursor } from "@/components/studio/CustomCursor";
import { HeaderNav } from "@/components/studio/HeaderNav";
import { HeroSection } from "@/components/studio/HeroSection";
import { AboutSection } from "@/components/studio/AboutSection";
import { ServicesSection } from "@/components/studio/ServicesSection";
import { PinnedProjects } from "@/components/studio/PinnedProjects";
import { HorizontalGallery } from "@/components/studio/HorizontalGallery";
import { BeforeAfterSection } from "@/components/studio/BeforeAfterSection";
import { ProcessSection } from "@/components/studio/ProcessSection";
import { BigTypographySection } from "@/components/studio/BigTypographySection";
import { PlantsSection } from "@/components/studio/PlantsSection";
import { WhyEvergreenSection } from "@/components/studio/WhyEvergreenSection";
import { StatisticsSection } from "@/components/studio/StatisticsSection";
import { TestimonialsSection } from "@/components/studio/TestimonialsSection";
import { FinalCTASection } from "@/components/studio/FinalCTASection";
import { ContactSection } from "@/components/studio/ContactSection";
import { FooterSection } from "@/components/studio/FooterSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Evergreen Landscapers | Premium Landscape Architecture & Garden Design",
      },
      {
        name: "description",
        content:
          "Evergreen Landscapers crafts bespoke luxury landscapes, residential garden architectures, reflection courtyards and private estate grounds.",
      },
      {
        property: "og:title",
        content:
          "Evergreen Landscapers | Luxury Landscape Architecture",
      },
      {
        property: "og:description",
        content:
          "Thoughtfully designed landscapes that bring together nature, architecture and everyday living.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  const [introFinished, setIntroFinished] = useState(false);

  // Initialize Lenis smooth scroll and synchronize with GSAP ScrollTrigger
  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* Desktop Custom Smooth Cursor */}
      <CustomCursor />

      {/* Cinematic 6-Phase Opening Sequence */}
      <IntroSequence onComplete={() => setIntroFinished(true)} />

      {/* Luxury Navigation Header */}
      <HeaderNav introFinished={introFinished} />

      <main className="relative bg-[#FCFCF8]">
        {/* Hero Section with Parallax & Masked Typography */}
        <HeroSection introFinished={introFinished} />

        {/* Editorial Storytelling About Section */}
        <AboutSection />

        {/* Interactive Services with Cursor Preview */}
        <ServicesSection />

        {/* Centerpiece Pinned Projects Experience */}
        <PinnedProjects />

        {/* Horizontal Project Gallery Track */}
        <HorizontalGallery />

        {/* Before / After Transformation Slider */}
        <BeforeAfterSection />

        {/* Interactive Process with Scroll-Linked Progress Line */}
        <ProcessSection />

        {/* Big Typography Moment */}
        <BigTypographySection />

        {/* Botanical Plant Collection */}
        <PlantsSection />

        {/* Why Evergreen - 4 Pillars */}
        <WhyEvergreenSection />

        {/* Statistics Count-Up */}
        <StatisticsSection />

        {/* Editorial Testimonials */}
        <TestimonialsSection />

        {/* Deep Forest Green Final CTA */}
        <FinalCTASection />

        {/* Luxury Contact Section */}
        <ContactSection />
      </main>

      {/* Luxury Footer with Official Logo */}
      <FooterSection />
    </>
  );
}
