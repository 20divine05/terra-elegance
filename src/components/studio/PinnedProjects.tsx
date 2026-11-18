import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronUp, ChevronDown } from "lucide-react";
import residenceImg from "@/assets/project-residence.jpg";
import courtyardImg from "@/assets/project-courtyard.jpg";
import terraceImg from "@/assets/project-terrace.jpg";
import estateImg from "@/assets/project-estate.jpg";
import fountainProjectImg from "@/assets/project-fountain.jpg";
import waterFeatureImg from "@/assets/project-water-feature.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
  features: string[];
}

const pinnedProjects: ProjectData[] = [
  {
    id: "villa",
    number: "01",
    title: "The Garden Residence",
    category: "Villa Landscape Architecture",
    location: "Private Residence",
    description:
      "A seamless integration of contemporary rectilinear architecture with lush subtropical planting, reflecting water elements and limestone terraces.",
    image: residenceImg,
    features: ["Infinity pool garden", "Specimen palm canopy", "Natural stone paving"],
  },
  {
    id: "courtyard",
    number: "02",
    title: "The Courtyard",
    category: "Residential Courtyard Garden",
    location: "Urban Estate",
    description:
      "An introspective urban oasis centered on a sculptural tree and dark granite reflecting pool, bringing quiet contemplation to the heart of the home.",
    image: courtyardImg,
    features: ["Architectural reflection pool", "Sculptural tree center", "Subtle evening lighting"],
  },
  {
    id: "fountain-promenade",
    number: "03",
    title: "The Tiered Water Promenade",
    category: "Classical Fountain Architecture",
    location: "Heritage Villa Estate",
    description:
      "A centerpiece hand-carved tiered limestone fountain with multi-directional cascades, bringing acoustic serenity and classical symmetry to formal boxwood parterres, white rose beds, and antique stone paving.",
    image: fountainProjectImg,
    features: [
      "Handcrafted tiered limestone fountain",
      "Cascading water choreography",
      "Geometric boxwood parterres",
      "Integrated recirculating hydraulics",
    ],
  },
  {
    id: "cascade-pavilion",
    number: "04",
    title: "The Cascade Pavilion",
    category: "Modern Architectural Water Feature",
    location: "Contemporary Residence",
    description:
      "A triple-spillway architectural sheer-descent water wall crafted in split-face basalt stone, flowing smoothly into a dark granite reflecting basin with concealed ambient cove lighting.",
    image: waterFeatureImg,
    features: [
      "Triple sheer-descent water wall",
      "Concealed ambient LED lighting",
      "Granite reflecting pool",
      "Smart water control automation",
    ],
  },
  {
    id: "terrace",
    number: "05",
    title: "Above the City",
    category: "Elevated Terrace & Sky Garden",
    location: "Penthouse Residence",
    description:
      "Layered vertical greenery, wind-resistant botanical selections, and bespoke teak lounge pavilions overlooking panoramic metropolitan horizons.",
    image: terraceImg,
    features: ["Vertical living green wall", "Micro-irrigation system", "Custom pergola seating"],
  },
  {
    id: "estate",
    number: "06",
    title: "The Open Estate",
    category: "Private Country Estate",
    location: "Expansive Countryside",
    description:
      "Expansive sweeping lawns framed by heritage trees, native flowering borders, and sculpted stone pathways designed for leisurely outdoor journeys.",
    image: estateImg,
    features: ["Heritage tree preservation", "Native meadow perennials", "Bespoke stone pathways"],
  },
];

function MobileProjectCard({
  project,
  total,
}: {
  project: ProjectData;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [userToggled, setUserToggled] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = cardRef.current;
    if (!el) return;

    // Detect when card is in the central reading area of the mobile viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsActive(true);
            setUserToggled(null);
          } else {
            setIsActive(false);
            setUserToggled(null);
          }
        });
      },
      {
        rootMargin: "-18% 0px -18% 0px",
        threshold: 0.25,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isOpen = userToggled !== null ? userToggled : isActive;

  return (
    <div
      ref={cardRef}
      className="relative w-full h-[520px] sm:h-[580px] rounded-2xl overflow-hidden shadow-2xl bg-[#174A32] select-none"
    >
      {/* 100% Full Bleed Photo (NO white box below) */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700"
        loading="lazy"
      />

      {/* Cinematic Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a140e]/95 via-[#0a140e]/25 to-[#0a140e]/40 pointer-events-none" />

      {/* Top Floating Badges */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#174A32]/90 backdrop-blur-md border border-[#A8BDA5]/40 text-[#DCE8D8] shadow-md">
          {project.number} / {String(total).padStart(2, "0")}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#FCFCF8]/95 backdrop-blur-md text-[#174A32] shadow-md">
          {project.location}
        </span>
      </div>

      {/* Resting Floating Bottom Bar (visible when popup is down) */}
      <div
        onClick={() => setUserToggled(true)}
        className={`absolute bottom-3 left-3 right-3 z-10 transition-all duration-300 ease-out cursor-pointer ${
          isOpen
            ? "opacity-0 pointer-events-none translate-y-3"
            : "opacity-100 pointer-events-auto translate-y-0"
        }`}
      >
        <div className="flex items-center justify-between gap-3 bg-[#0a140e]/75 backdrop-blur-md border border-[#FCFCF8]/20 p-3.5 rounded-xl text-[#FCFCF8] shadow-lg">
          <div className="flex-1 min-w-0 pr-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#A8BDA5] block truncate">
              {project.category}
            </span>
            <h3 className="font-display text-xl leading-tight truncate mt-0.5">
              {project.title}
            </h3>
          </div>
          <span className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCFCF8] text-[#174A32] text-xs font-bold uppercase tracking-wider shadow-md">
            <span>Details</span>
            <ChevronUp size={13} />
          </span>
        </div>
      </div>

      {/* POPUP OVERLAY (slides up while scrolling, slides down when scrolled past) */}
      <div
        className={`absolute inset-x-3 bottom-3 z-20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-[115%] opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-[#FCFCF8]/95 backdrop-blur-xl border border-[#DCE8D8] rounded-xl p-4 sm:p-5 shadow-2xl text-[#18251D] flex flex-col gap-2.5">
          {/* Header with category and hide toggle */}
          <div
            onClick={() => setUserToggled(false)}
            className="flex items-center justify-between cursor-pointer border-b border-[#DCE8D8]/70 pb-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-[#5F8F63] px-2 py-0.5 rounded bg-[#EEF5EB] border border-[#DCE8D8]">
                {project.number} / {String(total).padStart(2, "0")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#66736A]">
                {project.category}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setUserToggled(false);
              }}
              className="text-[11px] font-semibold text-[#66736A] hover:text-[#18251D] flex items-center gap-1"
            >
              <span>Hide</span>
              <ChevronDown size={14} />
            </button>
          </div>

          {/* Title */}
          <div>
            <h3 className="font-display text-2xl text-[#18251D] leading-tight">
              {project.title}
            </h3>
          </div>

          {/* Narrative description */}
          <p className="body-copy text-xs text-[#18251D]/80 leading-[1.65]">
            {project.description}
          </p>

          {/* Design Highlights pills */}
          <div>
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#5F8F63] block mb-1">
              Design Highlights
            </span>
            <div className="flex flex-wrap gap-1">
              {project.features.map((feat) => (
                <span
                  key={feat}
                  className="inline-block bg-[#EEF5EB] border border-[#DCE8D8] text-[#174A32] text-[10px] px-2 py-0.5 rounded-sm font-medium"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>

          {/* Request Project Details CTA */}
          <div className="pt-1">
            <a
              href="#contact"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-[#174A32] hover:bg-[#245C3A] text-[#FCFCF8] rounded-sm text-xs font-bold uppercase tracking-[0.14em] shadow-md transition-all active:scale-[0.99]"
            >
              <span>Request Project Details</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PinnedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Desktop ScrollTrigger pinning
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Only set up scroll triggers on large screens
      const media = window.matchMedia("(min-width: 1024px)");
      if (!media.matches) return;

      pinnedProjects.forEach((_, index) => {
        ScrollTrigger.create({
          trigger: `#project-step-${index}`,
          start: "top 60%",
          end: "bottom 60%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#FCFCF8] pt-20 md:pt-40 relative"
    >
      <div className="container-studio">
        {/* Section Header with Monumental Typography */}
        <div className="mb-14 md:mb-28">
          <span className="eyebrow text-[#174A32]">03 / SELECTED WORK</span>
          <h2 className="section-title text-[#18251D] mt-6 max-w-[1000px]">
            Landscapes we've <br />
            <em className="italic text-[#174A32]">brought to life.</em>
          </h2>
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[#66736A]">
            Concept imagery shown for illustration; bespoke projects tailored to each architecture.
          </p>
        </div>

        {/* ============================================================ */}
        {/* PHONE / MOBILE VIEW: Immersive Photo Cards with Scroll Popup */}
        {/* ============================================================ */}
        <div className="block lg:hidden space-y-8">
          {pinnedProjects.map((p) => (
            <MobileProjectCard
              key={p.id}
              project={p}
              total={pinnedProjects.length}
            />
          ))}
        </div>

        {/* ============================================================ */}
        {/* DESKTOP VIEW: Cinematic Sticky Pinned Experience (Unchanged)  */}
        {/* ============================================================ */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 md:gap-16 items-start relative">
          {/* Sticky Visual Showcase Column */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 h-[640px] w-full overflow-hidden rounded-sm shadow-2xl relative">
            {pinnedProjects.map((p, idx) => (
              <div
                key={p.id}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  idx === activeIndex
                    ? "opacity-100 scale-100 pointer-events-auto"
                    : "opacity-0 scale-105 pointer-events-none"
                }`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="image-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18251D]/75 via-transparent to-transparent pointer-events-none" />

                {/* Floating caption overlay on pinned image */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#FCFCF8]">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.24em] text-[#DCE8D8]">
                      {p.category}
                    </span>
                    <p className="font-display text-2xl md:text-3xl mt-1">
                      {p.title}
                    </p>
                  </div>
                  <span className="font-sans text-xs font-semibold tracking-widest text-[#DCE8D8] border border-[#FCFCF8]/30 px-3 py-1.5 rounded-full">
                    {p.number} / {String(pinnedProjects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Scrolling Narrative Information Column */}
          <div className="lg:col-span-5 flex flex-col gap-28 md:gap-44 py-6 md:py-16">
            {pinnedProjects.map((p, idx) => (
              <div
                id={`project-step-${idx}`}
                key={p.id}
                className={`transition-opacity duration-500 ${
                  idx === activeIndex ? "opacity-100" : "opacity-40"
                }`}
              >
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5F8F63]">
                  <span>Project {p.number}</span>
                  <span className="w-8 h-[1px] bg-[#DCE8D8]" />
                  <span>{p.location}</span>
                </div>

                <h3 className="font-display text-3xl md:text-5xl text-[#18251D] mt-4 leading-tight">
                  {p.title}
                </h3>

                <p className="body-copy text-base mt-6 text-[#66736A] leading-[1.85]">
                  {p.description}
                </p>

                <div className="mt-8 pt-6 border-t border-[#DCE8D8]">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#174A32] block mb-3">
                    Design Highlights
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {p.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-block bg-[#EEF5EB] text-[#174A32] text-xs px-3 py-1.5 rounded-sm font-medium"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#contact"
                    data-cursor="enquire"
                    className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#174A32] group"
                  >
                    <span>Request project details</span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
