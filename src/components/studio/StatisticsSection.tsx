import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

const stats: StatItem[] = [
  {
    target: 10,
    suffix: "+",
    label: "Years of Practice",
    detail: "Dedicated to enduring landscape architecture",
  },
  {
    target: 100,
    suffix: "+",
    label: "Landscapes Realized",
    detail: "Residential villas, private estates & terraces",
  },
  {
    target: 50,
    suffix: "+",
    label: "Botanical Species",
    detail: "Hand-curated for resilience and elegance",
  },
  {
    target: 100,
    suffix: "%",
    label: "Craft Commitment",
    detail: "Tailored to architecture and natural topography",
  },
];

export function StatisticsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => {
          stats.forEach((item, index) => {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: item.target,
              duration: 2,
              ease: "power2.out",
              onUpdate: () => {
                setCounts((prev) => {
                  const updated = [...prev];
                  updated[index] = Math.floor(obj.val);
                  return updated;
                });
              },
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#DCE8D8] text-[#18251D] relative overflow-hidden"
    >
      <div className="container-studio">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-[#174A32] leading-none">
                {counts[i]}
                {stat.suffix}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#18251D] mt-3">
                {stat.label}
              </span>
              <p className="text-xs text-[#66736A] mt-1 max-w-[200px]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
