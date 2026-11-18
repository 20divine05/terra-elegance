import { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import courtyardImg from "@/assets/project-courtyard.jpg";
import residenceImg from "@/assets/project-residence.jpg";
import terraceImg from "@/assets/project-terrace.jpg";
import estateImg from "@/assets/project-estate.jpg";
import plantingImg from "@/assets/planting-garden.jpg";
import heroImg from "@/assets/hero-garden.jpg";
import fountainImg from "@/assets/service-fountain.jpg";

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const servicesList: ServiceItem[] = [
  {
    id: "01",
    title: "Landscape Design & Planning",
    subtitle: "Thoughtful concepts shaped around architecture, place and the way you live.",
    image: courtyardImg,
  },
  {
    id: "02",
    title: "Garden Development",
    subtitle: "Careful ground preparation, planting and finishing from the first line to the last detail.",
    image: residenceImg,
  },
  {
    id: "03",
    title: "Lawn Installation",
    subtitle: "Beautiful, enduring green spaces established with the right foundation.",
    image: estateImg,
  },
  {
    id: "04",
    title: "Plantation & Plant Supply",
    subtitle: "A considered selection of plants chosen for form, texture and long-term growth.",
    image: plantingImg,
  },
  {
    id: "05",
    title: "Irrigation Systems",
    subtitle: "Efficient watering strategies that support healthy landscapes with less waste.",
    image: terraceImg,
  },
  {
    id: "06",
    title: "Landscape Maintenance",
    subtitle: "Seasonal care that allows a garden to mature gracefully over time.",
    image: heroImg,
  },
  {
    id: "07",
    title: "Hardscape & Outdoor Spaces",
    subtitle: "Paths, terraces and architectural elements that extend life outdoors.",
    image: courtyardImg,
  },
  {
    id: "08",
    title: "Vertical & Terrace Gardens",
    subtitle: "Layered greenery for compact, elevated and unexpected spaces.",
    image: terraceImg,
  },
  {
    id: "09",
    title: "Water Features",
    subtitle: "Quiet moments of movement and reflection integrated into the landscape.",
    image: courtyardImg,
  },
  {
    id: "10",
    title: "Outdoor Lighting",
    subtitle: "Subtle illumination that reveals the garden after dark.",
    image: residenceImg,
  },
  {
    id: "11",
    title: "Plant Health & Pest Management",
    subtitle: "Attentive, considered care for resilient, thriving botanical ecosystems.",
    image: plantingImg,
  },
  {
    id: "12",
    title: "MEP Planning & Execution",
    subtitle: "Coordinated technical infrastructure for seamless outdoor living.",
    image: estateImg,
  },
  {
    id: "13",
    title: "Fountain Construction & Water Features",
    subtitle:
      "Custom-designed fountains and water features that bring movement, elegance and tranquility to gardens, villas, resorts and commercial landscapes.",
    image: fountainImg,
  },
];

function ServiceCard({
  service,
  isActive,
  onToggle,
}: {
  service: ServiceItem;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      data-service-card-id={service.id}
      onClick={onToggle}
      className={`group relative p-5 md:p-7 rounded-2xl border transition-all duration-500 cursor-pointer ${
        isActive
          ? "bg-[#FCFCF8] border-[#174A32] shadow-2xl -translate-y-2 md:-translate-y-3 scale-[1.01] md:scale-[1.015] ring-2 ring-[#174A32]/25 z-10 opacity-100"
          : "bg-[#FCFCF8]/75 border-[#DCE8D8] hover:border-[#A8BDA5] hover:bg-[#FCFCF8] shadow-sm translate-y-0 scale-100 opacity-70 hover:opacity-100"
      }`}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <span
            className={`font-mono text-xs md:text-sm font-bold px-3 py-1 rounded-full transition-all duration-300 shrink-0 ${
              isActive
                ? "bg-[#174A32] text-[#FCFCF8] shadow-sm"
                : "bg-[#EEF5EB] text-[#5F8F63] group-hover:bg-[#174A32] group-hover:text-[#FCFCF8]"
            }`}
          >
            {service.id}
          </span>
          <h3
            className={`font-display text-xl sm:text-2xl md:text-3xl transition-colors duration-300 truncate sm:whitespace-normal ${
              isActive
                ? "text-[#174A32] font-semibold"
                : "text-[#18251D] group-hover:text-[#174A32]"
            }`}
          >
            {service.title}
          </h3>
        </div>

        <div className="shrink-0 flex items-center">
          <span
            className={`p-2 sm:p-2.5 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-[#174A32] text-[#FCFCF8] rotate-45 shadow-sm"
                : "bg-[#EEF5EB] text-[#174A32] group-hover:bg-[#174A32] group-hover:text-[#FCFCF8]"
            }`}
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>

      {/* Subtitle Description */}
      <p className="mt-2.5 text-xs md:text-sm text-[#66736A] leading-relaxed max-w-[760px] sm:pl-14">
        {service.subtitle}
      </p>

      {/* Expanded reveal when active (desktop & mobile, strictly single card active at any time) */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive
            ? "max-h-[540px] opacity-100 mt-5 pt-4 border-t border-[#DCE8D8]"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center">
          <div className="md:col-span-7 relative h-48 sm:h-56 md:h-64 w-full rounded-xl overflow-hidden shadow-md">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18251D]/65 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 text-[#FCFCF8]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#DCE8D8]">
                Evergreen Service {service.id}
              </span>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col justify-between space-y-4">
            <p className="text-xs md:text-sm text-[#66736A] leading-relaxed">
              {service.subtitle}
            </p>
            <div>
              <a
                href="#contact"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#FCFCF8] bg-[#174A32] hover:bg-[#1f5c3e] px-4 py-2.5 rounded-sm transition-all duration-300 shadow-sm"
              >
                <span>Enquire about this service</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Single focal card tracker on scroll: only ONE card opens at a time on desktop & mobile
  useEffect(() => {
    if (typeof window === "undefined") return;

    let ticking = false;

    const updateFocalCard = () => {
      const container = containerRef.current;
      if (!container) return;

      const cards = container.querySelectorAll<HTMLElement>("[data-service-card-id]");
      if (!cards.length) return;

      const viewportHeight = window.innerHeight;
      const focalLine = viewportHeight * 0.45; // Golden reading position

      let closestId: string | null = null;
      let minDistance = Infinity;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        // Check if card intersects the active reading window of the screen
        if (rect.bottom > viewportHeight * 0.18 && rect.top < viewportHeight * 0.78) {
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - focalLine);
          if (distance < minDistance) {
            minDistance = distance;
            closestId = card.getAttribute("data-service-card-id");
          }
        }
      });

      setActiveId(closestId);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateFocalCard);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateFocalCard();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="services"
      className="py-28 md:py-36 bg-[#EEF5EB] relative overflow-hidden"
    >
      <div className="container-studio">
        {/* Section Header */}
        <div className="mb-14 md:mb-20">
          <span className="eyebrow text-[#174A32]">02 / WHAT WE CREATE</span>
          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="section-title text-[#18251D] max-w-[800px]">
              One vision. <br />
              <em className="italic text-[#174A32]">Every detail.</em>
            </h2>
            <p className="body-copy max-w-[360px] text-[#66736A]">
              From concept to completion, we shape landscapes that feel
              effortless, harmonious and enduring.
            </p>
          </div>
        </div>

        {/* Services Box Cards with Scroll Popup Effect (strictly one card active at a time) */}
        <div ref={containerRef} className="space-y-4 md:space-y-5">
          {servicesList.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isActive={activeId === service.id}
              onToggle={() => setActiveId((prev) => (prev === service.id ? null : service.id))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
