import { useEffect, useRef } from "react";
import estateImg from "@/assets/project-estate.jpg";
import { Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const pillars = [
  {
    num: "01",
    title: "Thoughtful Spatial Design",
    description:
      "Every landscape begins with the space, its natural topography, architectural alignment and the effortless way you live within it.",
  },
  {
    num: "02",
    title: "Quality Botanical Selection",
    description:
      "Specimens are hand-curated from trusted nurseries with rigorous attention to climate tolerance, root integrity and long-term maturity.",
  },
  {
    num: "03",
    title: "Crafted Stonework & Execution",
    description:
      "From sub-base compaction and concealed smart drainage to handcrafted dry-stack stone walls, precision is evident in every joint.",
  },
  {
    num: "04",
    title: "Dedicated Long-Term Stewardship",
    description:
      "Living architecture thrives when guided by thoughtful hands. We provide seasonal horticultural care as your garden matures with grace.",
  },
];

export function WhyEvergreenSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = pillarsRef.current ? Array.from(pillarsRef.current.children) : [];
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.18,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 md:py-36 bg-[#FCFCF8] relative overflow-hidden"
    >
      <div className="container-studio">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Architectural Photo with Green Border Accent */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[480px] md:h-[680px] w-full rounded-sm overflow-hidden shadow-2xl">
              <img
                src={estateImg}
                alt="Mature trees, planted borders and stone walkway"
                className="image-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#174A32]/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-[#EEF5EB] border border-[#DCE8D8] p-6 shadow-xl max-w-[240px]">
              <span className="text-3xl font-display text-[#174A32] block font-bold">
                100%
              </span>
              <span className="text-xs uppercase tracking-widest text-[#66736A] mt-1 block">
                Bespoke Design & Living Craft
              </span>
            </div>
          </div>

          {/* Right Column: 4 Pillars with Green Accent Lines */}
          <div className="lg:col-span-6">
            <span className="eyebrow text-[#174A32]">07 / THE EVERGREEN STANDARD</span>
            <h2 className="section-title text-[#18251D] mt-6">
              Designed with <br />
              <em className="italic text-[#174A32]">purpose.</em>
            </h2>

            <div ref={pillarsRef} className="mt-12 space-y-6">
              {pillars.map((item) => (
                <div
                  key={item.num}
                  className="p-6 bg-[#EEF5EB]/60 border-l-2 border-[#174A32] rounded-r-sm hover:bg-[#EEF5EB] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#5F8F63]">
                      {item.num}
                    </span>
                    <h3 className="font-display text-2xl text-[#18251D]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="body-copy text-sm mt-2 text-[#66736A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
