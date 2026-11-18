import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import logoSymbol from "@/assets/logo-symbol.png";

interface IntroSequenceProps {
  onComplete: () => void;
}

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const blob1Ref = useRef<SVGCircleElement>(null);
  const blob2Ref = useRef<SVGCircleElement>(null);
  const blob3Ref = useRef<SVGCircleElement>(null);
  const blob4Ref = useRef<SVGCircleElement>(null);

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check session storage
    const hasSeen = sessionStorage.getItem("evergreen_intro_played");
    if (hasSeen) {
      setVisible(false);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("evergreen_intro_played", "true");
          setVisible(false);
          onComplete();
        },
      });

      // Split brand text into individual letters
      const letters = textRef.current ? Array.from(textRef.current.children) : [];

      // PHASE 1 — Logo Entrance (scale, blur, opacity)
      tl.fromTo(
        logoRef.current,
        {
          opacity: 0,
          scale: 0.72,
          filter: "blur(14px)",
        },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.15,
          ease: "power4.out",
        }
      );

      // PHASE 2 — Brand Reveal with letter stagger and expanding line
      if (letters.length > 0) {
        tl.fromTo(
          letters,
          {
            opacity: 0,
            y: 18,
          },
          {
            opacity: 1,
            y: 0,
            stagger: 0.035,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        );
      }

      tl.fromTo(
        lineRef.current,
        {
          scaleX: 0,
          transformOrigin: "center",
        },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power3.inOut",
        },
        "-=0.3"
      );

      tl.fromTo(
        tagRef.current,
        {
          opacity: 0,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.4"
      );

      // Brief elegant pause
      tl.to({}, { duration: 0.4 });

      // Fade out preloader content before liquid transition
      tl.to(
        [logoRef.current, textRef.current, lineRef.current, tagRef.current],
        {
          opacity: 0,
          scale: 0.94,
          duration: 0.45,
          ease: "power2.inOut",
        }
      );

      // PHASE 3 — Organic Liquid Transition: Blobs expand from different screen corners
      tl.fromTo(
        blob1Ref.current,
        { r: 0 },
        { r: "130%", duration: 1.25, ease: "power3.inOut" },
        "-=0.2"
      );

      tl.fromTo(
        blob2Ref.current,
        { r: 0 },
        { r: "125%", duration: 1.2, ease: "power3.inOut" },
        "-=1.05"
      );

      tl.fromTo(
        blob3Ref.current,
        { r: 0 },
        { r: "120%", duration: 1.15, ease: "power3.inOut" },
        "-=0.95"
      );

      tl.fromTo(
        blob4Ref.current,
        { r: 0 },
        { r: "140%", duration: 1.25, ease: "power3.inOut" },
        "-=0.9"
      );

      // Fade out the entire transition overlay smoothly to reveal the hero
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!visible) return null;

  const brandName = "EVERGREEN LANDSCAPERS";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#EEF5EB] overflow-hidden select-none pointer-events-auto"
      style={{ willChange: "opacity" }}
    >
      {/* Background Organic Blobs SVG for Liquid Transition */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Blob 1: Forest Green expanding from bottom right */}
        <circle
          ref={blob1Ref}
          cx="88%"
          cy="92%"
          r="0"
          fill="#174A32"
          opacity="0.95"
        />
        {/* Blob 2: Sage Green expanding from top left */}
        <circle
          ref={blob2Ref}
          cx="12%"
          cy="15%"
          r="0"
          fill="#5F8F63"
          opacity="0.9"
        />
        {/* Blob 3: Light Sage expanding from bottom left */}
        <circle
          ref={blob3Ref}
          cx="20%"
          cy="85%"
          r="0"
          fill="#A8BDA5"
          opacity="0.95"
        />
        {/* Blob 4: Final Forest green wave expanding from center */}
        <circle
          ref={blob4Ref}
          cx="50%"
          cy="50%"
          r="0"
          fill="#174A32"
          opacity="1"
        />
      </svg>

      {/* Center Brand Identity Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Phase 1: Symbol Logo */}
        <div className="relative mb-6">
          <img
            ref={logoRef}
            src={logoSymbol}
            alt="Evergreen Landscapers"
            className="h-20 w-auto md:h-28 object-contain drop-shadow-sm"
          />
        </div>

        {/* Phase 2: Letter-spaced Brand Title */}
        <div
          ref={textRef}
          className="flex flex-wrap justify-center font-sans text-xs md:text-sm font-semibold tracking-[0.34em] text-[#174A32] uppercase mb-4"
        >
          {brandName.split("").map((char, index) => (
            <span
              key={index}
              className="inline-block"
              style={{ whiteSpace: char === " " ? "pre" : "normal" }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* Horizontal Expanding Architectural Line */}
        <div
          ref={lineRef}
          className="w-24 md:w-36 h-[1.5px] bg-[#245C3A] opacity-60 mb-3"
        />

        {/* Phase 2: Studio Tagline */}
        <div
          ref={tagRef}
          className="font-sans text-[9px] md:text-[10px] font-bold tracking-[0.42em] text-[#5F8F63] uppercase"
        >
          DESIGN • BUILD • CARE
        </div>
      </div>
    </div>
  );
}
