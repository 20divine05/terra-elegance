import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import courtyardImg from "@/assets/project-courtyard.jpg";
import plantingImg from "@/assets/planting-garden.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingLine1Ref = useRef<HTMLSpanElement>(null);
  const headingLine2Ref = useRef<HTMLSpanElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const secondaryImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading reveal on scroll
      gsap.fromTo(
        headingLine1Ref.current,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        headingLine2Ref.current,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Main image clip-path expand and scale down
      if (mainImageRef.current) {
        gsap.fromTo(
          mainImageRef.current.querySelector("img"),
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: mainImageRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Secondary floating image parallax offset
      if (secondaryImageRef.current) {
        gsap.to(secondaryImageRef.current, {
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 md:py-40 bg-[#FCFCF8] relative overflow-hidden"
    >
      {/* Decorative subtle architectural line */}
      <div className="container-studio">
        {/* Section Label */}
        <div className="mb-6">
          <span className="eyebrow text-[#174A32]">01 / ABOUT EVERGREEN</span>
        </div>

        {/* Large Editorial Heading */}
        <div className="max-w-[960px] mb-16 md:mb-24">
          <h2 className="section-title text-[#18251D]">
            <span className="line-mask">
              <span ref={headingLine1Ref} className="line-inner block">
                Not just gardens.
              </span>
            </span>
            <span className="line-mask mt-1">
              <span
                ref={headingLine2Ref}
                className="line-inner block italic text-[#174A32]"
              >
                Places to belong.
              </span>
            </span>
          </h2>
        </div>

        {/* Editorial Content Grid with Overlapping Images */}
        <div className="grid gap-14 lg:grid-cols-12 items-center">
          {/* Text Storytelling Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <p className="body-copy text-lg leading-[1.85] text-[#66736A]">
              We bring landscape design, horticulture and craftsmanship
              together to create outdoor environments that feel deeply
              connected to their surroundings — and to the people who inhabit
              them.
            </p>
            <p className="body-copy text-base leading-[1.85] text-[#66736A] mt-6">
              From the initial site topography to the final mature specimen
              placement, we believe the most memorable spaces are both
              artistically disciplined and made to last across generations.
            </p>

            <div className="mt-10 pt-8 border-t border-[#DCE8D8] flex items-center justify-between">
              <div>
                <span className="block font-display text-2xl text-[#174A32]">
                  Evergreen Studio
                </span>
                <span className="text-xs uppercase tracking-widest text-[#66736A]">
                  Landscape Architecture
                </span>
              </div>
              <a
                href="#process"
                data-cursor="explore"
                className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#174A32] group"
              >
                <span>Our approach</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>

          {/* Overlapping Dual Image Composition */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            {/* Primary Large Landscape Image */}
            <div
              ref={mainImageRef}
              className="relative h-[440px] md:h-[620px] w-full overflow-hidden shadow-2xl rounded-sm"
              style={{ clipPath: "inset(0% 0% 0% 0%)" }}
            >
              <img
                src={courtyardImg}
                alt="Sculptural tree and reflecting pool in a contemporary courtyard"
                className="image-cover"
                loading="lazy"
              />
              <span className="absolute bottom-0 right-0 bg-[#FCFCF8] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#174A32]">
                Nature in every detail
              </span>
            </div>

            {/* Secondary Floating Overlapping Detail Photo */}
            <div
              ref={secondaryImageRef}
              className="hidden sm:block absolute -bottom-12 -left-10 w-[240px] md:w-[280px] h-[300px] md:h-[340px] overflow-hidden shadow-2xl border-4 border-[#FCFCF8] z-20"
            >
              <img
                src={plantingImg}
                alt="Architectural garden planting detail"
                className="image-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#174A32]/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
