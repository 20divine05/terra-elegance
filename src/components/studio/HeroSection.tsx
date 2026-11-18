import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hero-garden.jpg";
import gsap from "gsap";

interface HeroSectionProps {
  introFinished: boolean;
}

export function HeroSection({ introFinished }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax Effect (Desktop only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX / innerWidth - 0.5) * 32;
      targetY = (e.clientY / innerHeight - 0.5) * 24;
    };

    const update = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(1.06) translate(${currentX * 0.7}px, ${currentY * 0.7}px)`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translate(${-currentX * 0.3}px, ${-currentY * 0.3}px)`;
      }

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  // Cinematic Hero Reveal when intro completes
  useEffect(() => {
    if (!introFinished || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Media scale & blur reveal
      tl.fromTo(
        mediaRef.current,
        { scale: 1.18, opacity: 0, filter: "blur(10px)" },
        { scale: 1.06, opacity: 1, filter: "blur(0px)", duration: 1.4 }
      );

      // Label
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.9"
      );

      // Masked typography line-by-line reveal
      tl.fromTo(
        [line1Ref.current, line2Ref.current],
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.18,
          duration: 1.1,
          ease: "power4.out",
        },
        "-=0.6"
      );

      // Supporting description
      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.7"
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8 },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [introFinished]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="hero flex items-center"
      aria-label="Evergreen Landscapers Hero"
    >
      {/* Background Media with mouse parallax & film grain */}
      <div ref={mediaRef} className="hero-media">
        <img
          src={heroImg}
          alt="Architectural garden with mature trees, natural stone and a modern villa"
          width={1600}
          height={1104}
          fetchPriority="high"
          className="image-cover"
        />
      </div>

      {/* Natural light green & forest gradient wash */}
      <div className="hero-overlay" />
      <div className="hero-grain" />

      {/* Hero Typography Content */}
      <div className="container-studio relative z-10 pt-28 pb-16">
        <div ref={contentRef} className="max-w-[1050px]">
          {/* Eyebrow Label */}
          <div ref={labelRef} className="mb-6">
            <span className="eyebrow text-[#EEF5EB] drop-shadow-sm">
              EVERGREEN LANDSCAPERS
            </span>
          </div>

          {/* Masked Main Heading */}
          <h1 className="hero-title display tracking-tight text-[#FCFCF8]">
            <span className="line-mask">
              <span ref={line1Ref} className="line-inner block">
                Outdoor spaces,
              </span>
            </span>
            <span className="line-mask mt-1">
              <span
                ref={line2Ref}
                className="line-inner block italic font-normal text-[#DCE8D8]"
              >
                beautifully lived.
              </span>
            </span>
          </h1>

          {/* Supporting Text */}
          <p
            ref={descRef}
            className="mt-8 max-w-[560px] text-base md:text-xl font-normal leading-[1.8] text-[#FCFCF8]/90 drop-shadow-sm"
          >
            Thoughtfully designed landscapes that bring together nature,
            architecture and everyday living.
          </p>

          {/* Animated Action Buttons */}
          <div
            ref={ctaRef}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <a
              href="#projects"
              data-cursor="explore"
              className="studio-button bg-[#FCFCF8] text-[#174A32] hover:bg-[#EEF5EB] shadow-lg"
            >
              Explore our work <ArrowUpRight size={16} />
            </a>
            <a
              href="#contact"
              data-cursor="contact"
              className="studio-button border border-[#FCFCF8]/80 text-[#FCFCF8] bg-transparent hover:bg-[#FCFCF8] hover:text-[#174A32]"
            >
              Start a conversation <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Explore Indicator */}
      <div className="container-studio absolute inset-x-0 bottom-8 z-10 hidden md:flex items-end justify-between text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FCFCF8]/80">
        <a
          href="#about"
          data-cursor="scroll"
          className="group flex items-center gap-4 transition-colors hover:text-[#FCFCF8]"
        >
          <span>Scroll to explore</span>
          <div className="relative flex flex-col items-center">
            <span className="h-9 w-[1.5px] bg-[#FCFCF8]/40 overflow-hidden relative">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-[#FCFCF8] animate-[bounce_2s_infinite]" />
            </span>
            <ArrowDown
              size={13}
              className="mt-1 transition-transform group-hover:translate-y-1"
            />
          </div>
        </a>
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5F8F63] animate-pulse" />
          <span>Design · Build · Care</span>
        </div>
      </div>
    </section>
  );
}
