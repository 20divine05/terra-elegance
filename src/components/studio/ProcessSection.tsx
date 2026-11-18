import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

import consultationImg from "@/assets/phase-consultation.jpg";
import siteAnalysisImg from "@/assets/phase-site-analysis.jpg";
import masterDesignImg from "@/assets/phase-master-design.jpg";
import executionImg from "@/assets/phase-execution.jpg";
import stewardshipImg from "@/assets/phase-stewardship.jpg";

interface StepItem {
  id: string;
  num: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
  image: string;
}

const steps: StepItem[] = [
  {
    id: "step-1",
    num: "01",
    title: "Consultation",
    headline: "Listening to the space & your life",
    description:
      "We begin by understanding how you want to live outdoors. We discuss lifestyle aspirations, family requirements, architectural dialogue, and seasonal expectations.",
    deliverables: ["Initial spatial assessment", "Client vision briefing", "Budget & schedule parameters"],
    image: consultationImg,
  },
  {
    id: "step-2",
    num: "02",
    title: "Site Analysis",
    headline: "Reading the ground & natural light",
    description:
      "Every lasting landscape starts with the geology. We study micro-climates, sun angles across seasons, soil depth and pH, prevailing winds, and stormwater drainage patterns.",
    deliverables: ["Microclimate & sunlight map", "Soil & drainage profiling", "Existing vegetation survey"],
    image: siteAnalysisImg,
  },
  {
    id: "step-3",
    num: "03",
    title: "Master Design",
    headline: "Unifying architecture & living nature",
    description:
      "We shape a cohesive spatial concept. Hardscape materials, terrace alignments, water features, bespoke lighting, and layered botanical palettes are orchestrated together.",
    deliverables: ["3D architectural visualizations", "Hardscape & civil plans", "Curated botanical palette"],
    image: masterDesignImg,
  },
  {
    id: "step-4",
    num: "04",
    title: "Artisanal Execution",
    headline: "Groundwork, masonry & specimen planting",
    description:
      "Our master craftsmen and horticulturists bring the design into reality with millimeter precision—from structural retaining walls to hand-selected specimen trees.",
    deliverables: ["Civil & stone craftsmanship", "Automated smart irrigation", "Mature specimen installation"],
    image: executionImg,
  },
  {
    id: "step-5",
    num: "05",
    title: "Ongoing Stewardship",
    headline: "Allowing the garden to mature with grace",
    description:
      "A landscape is living architecture that breathes and grows. Our dedicated horticultural team provides seasonal pruning, nutrient balancing, and proactive care.",
    deliverables: ["Seasonal cultivation schedule", "Soil nutrient monitoring", "Long-term maturity stewardship"],
    image: stewardshipImg,
  },
];

export function ProcessSection() {
  const containerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Create scroll triggers for each step
      steps.forEach((_, idx) => {
        ScrollTrigger.create({
          trigger: `#process-card-${idx}`,
          start: "top 65%",
          end: "bottom 65%",
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });

      // Overall progress bar fill
      if (containerRef.current && progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 50%",
              end: "bottom 80%",
              scrub: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-28 md:py-40 bg-[#174A32] text-[#FCFCF8] relative overflow-hidden"
    >
      {/* Decorative ambient subtle green glow circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#245C3A]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#5F8F63]/20 blur-3xl pointer-events-none" />

      <div className="container-studio relative z-10">
        {/* Section Heading */}
        <div className="mb-20 md:mb-28 max-w-[840px]">
          <span className="eyebrow text-[#A8BDA5]">05 / OUR PROCESS</span>
          <h2 className="section-title text-[#FCFCF8] mt-6">
            From vision <br />
            <em className="italic text-[#DCE8D8]">to landscape.</em>
          </h2>
          <p className="body-copy text-[#DCE8D8]/80 text-lg mt-6 max-w-[580px]">
            An intentional journey shaped by architecture, ecology, and uncompromising craftsmanship at every stage.
          </p>
        </div>

        {/* Dynamic Horizontal Progress Track (Desktop) */}
        <div className="hidden lg:block mb-16 relative">
          <div className="h-[2px] w-full bg-[#245C3A] relative overflow-hidden">
            <div
              ref={progressBarRef}
              className="absolute inset-y-0 left-0 w-full bg-[#A8BDA5] origin-left"
              style={{ transform: "scaleX(0.2)" }}
            />
          </div>
          <div className="flex justify-between mt-4">
            {steps.map((st, i) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(`process-card-${i}`);
                  el?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className={`text-left transition-colors focus:outline-none ${
                  i === activeStep ? "text-[#FCFCF8]" : "text-[#A8BDA5]/60 hover:text-[#A8BDA5]"
                }`}
              >
                <span className="font-mono text-xs block font-bold">
                  {st.num}
                </span>
                <span className="text-xs uppercase tracking-wider font-semibold block mt-1">
                  {st.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Steps Detailed Cards */}
        <div className="space-y-12 md:space-y-20">
          {steps.map((step, idx) => (
            <div
              id={`process-card-${idx}`}
              key={step.id}
              className={`relative overflow-hidden group p-8 md:p-14 border rounded-sm transition-all duration-500 shadow-xl ${
                idx === activeStep
                  ? "border-[#A8BDA5] shadow-2xl ring-1 ring-[#A8BDA5]/40"
                  : "border-[#2d6342]/70 hover:border-[#A8BDA5]/70 opacity-95 hover:opacity-100"
              }`}
            >
              {/* Blurred Background Image Respective to Phase */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover scale-105 filter blur-[5px] md:blur-[7px] opacity-70 group-hover:opacity-85 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                {/* Balanced dark green gradient tint so text remains crisp and highly legible */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    idx === activeStep
                      ? "bg-gradient-to-r from-[#0a2014]/85 via-[#0d2b1b]/65 to-[#0a2014]/50"
                      : "bg-gradient-to-r from-[#0c2417]/88 via-[#0e2c1c]/70 to-[#0c2417]/55"
                  }`}
                />
              </div>

              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-start">
                {/* Big Step Number */}
                <div className="lg:col-span-2">
                  <span className="font-display text-5xl md:text-7xl text-[#A8BDA5]">
                    {step.num}
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-[0.24em] text-[#DCE8D8] mt-2">
                    Phase {step.num}
                  </span>
                </div>

                {/* Narrative Details */}
                <div className="lg:col-span-6">
                  <h3 className="font-display text-3xl md:text-4xl text-[#FCFCF8]">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base italic text-[#A8BDA5] mt-1 font-serif">
                    "{step.headline}"
                  </p>
                  <p className="body-copy text-[#FCFCF8]/85 text-base leading-[1.85] mt-4">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="lg:col-span-4 bg-[#174A32]/85 backdrop-blur-md p-6 border border-[#245C3A]/80 rounded-sm shadow-inner">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A8BDA5] block mb-3">
                    Phase Deliverables
                  </span>
                  <ul className="space-y-2.5">
                    {step.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 text-xs text-[#DCE8D8]"
                      >
                        <Check size={14} className="text-[#A8BDA5] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
