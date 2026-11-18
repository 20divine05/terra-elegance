import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function BigTypographySection() {
  const containerRef = useRef<HTMLElement>(null);
  const word1Ref = useRef<HTMLDivElement>(null);
  const word2Ref = useRef<HTMLDivElement>(null);
  const word3Ref = useRef<HTMLDivElement>(null);
  const leafSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Parallax speeds on each line of typography
      if (word1Ref.current) {
        gsap.to(word1Ref.current, {
          x: -40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (word2Ref.current) {
        gsap.to(word2Ref.current, {
          x: 40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (word3Ref.current) {
        gsap.to(word3Ref.current, {
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // Gentle rotation on decorative organic SVG
      if (leafSvgRef.current) {
        gsap.to(leafSvgRef.current, {
          rotation: 30,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-32 md:py-48 bg-[#EEF5EB] text-[#18251D] relative overflow-hidden flex items-center justify-center select-none"
    >
      {/* Decorative Organic Leaf Silhouette in the background */}
      <svg
        ref={leafSvgRef}
        className="absolute w-[600px] h-[600px] opacity-[0.06] pointer-events-none text-[#174A32]"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M50 0 C70 30 100 50 100 80 C100 100 80 100 50 100 C20 100 0 100 0 80 C0 50 30 30 50 0 Z" />
      </svg>

      <div className="container-studio relative z-10 text-center">
        <span className="eyebrow text-[#5F8F63] mb-8 justify-center">
          ARCHITECTURAL PHILOSOPHY
        </span>

        {/* Monumental Centered Typography with Parallax */}
        <div className="font-display uppercase tracking-tight text-5xl sm:text-7xl md:text-9xl lg:text-[140px] leading-[0.9] text-[#18251D] font-normal">
          <div ref={word1Ref} className="block will-change-transform">
            YOUR SPACE
          </div>
          <div
            ref={word2Ref}
            className="block text-[#174A32] italic font-normal will-change-transform mt-2 md:mt-4"
          >
            CAN FEEL
          </div>
          <div ref={word3Ref} className="block will-change-transform mt-2 md:mt-4">
            ALIVE.
          </div>
        </div>

        <p className="mt-10 max-w-[480px] mx-auto text-[#66736A] text-sm md:text-base leading-relaxed">
          Where natural stone, filtered light, and living canopies transform
          everyday moments into restorative outdoor rituals.
        </p>
      </div>
    </section>
  );
}
