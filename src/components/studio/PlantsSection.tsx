import { useState, useRef, useEffect } from "react";
import plantingImg from "@/assets/planting-garden.jpg";
import courtyardImg from "@/assets/project-courtyard.jpg";
import terraceImg from "@/assets/project-terrace.jpg";
import estateImg from "@/assets/project-estate.jpg";
import residenceImg from "@/assets/project-residence.jpg";
import heroImg from "@/assets/hero-garden.jpg";
import ctaImg from "@/assets/cta-garden.jpg";
import { ArrowUpRight } from "lucide-react";

interface PlantCategory {
  id: string;
  name: string;
  tagline: string;
  botanicalExamples: string[];
  climate: string;
  image: string;
}

const plantCategories: PlantCategory[] = [
  {
    id: "trees",
    name: "Architectural Trees",
    tagline: "Canopy structures, weeping specimens and evergreen screening",
    botanicalExamples: ["Olive (Olea europaea)", "Magnolia grandiflora", "Japanese Maple (Acer palmatum)"],
    climate: "Temperate & Sun-drenched",
    image: courtyardImg,
  },
  {
    id: "palms",
    name: "Specimen Palms",
    tagline: "Exotic silhouettes, feather fronds and vertical coastal presence",
    botanicalExamples: ["Bismarck Palm", "Canary Island Date Palm", "Mediterranean Fan Palm"],
    climate: "Subtropical & Coastal",
    image: residenceImg,
  },
  {
    id: "ornamentals",
    name: "Ornamentals & Grasses",
    tagline: "Sensory movement, tactile plumes and year-round wind poetry",
    botanicalExamples: ["Miscanthus sinensis", "Pennisetum alopecuroides", "Stipa tenuissima"],
    climate: "Sun & Partial Shade",
    image: plantingImg,
  },
  {
    id: "flowering",
    name: "Flowering Perennials",
    tagline: "Seasonal color rhythms, pollinator blooms and fragrant evenings",
    botanicalExamples: ["Salvia nemorosa", "Echinacea purpurea", "Agapanthus praecox"],
    climate: "Full Sun",
    image: estateImg,
  },
  {
    id: "shrubs",
    name: "Sculpted Shrubs",
    tagline: "Formal topiary spheres, cloud-pruned hedges and architectural borders",
    botanicalExamples: ["Buxus sempervirens", "Taxus baccata", "Pittosporum tobira"],
    climate: "Versatile",
    image: terraceImg,
  },
  {
    id: "ground-covers",
    name: "Living Ground Covers",
    tagline: "Soft velvet carpets, weed-suppressing mats and stone joint infills",
    botanicalExamples: ["Thymus serpyllum", "Soleirolia soleirolii", "Vinca minor"],
    climate: "Shade to Full Sun",
    image: heroImg,
  },
  {
    id: "indoor-plants",
    name: "Atrium & Interior Plants",
    tagline: "Purifying biophilic statements for covered patios and bright interiors",
    botanicalExamples: ["Ficus lyrata", "Monstera deliciosa", "Strelitzia nicolai"],
    climate: "Interior & Filtered Light",
    image: ctaImg,
  },
];

function BotanicalCard({
  category,
  index,
  isActive,
  onSelect,
}: {
  category: PlantCategory;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      data-botanical-card-id={category.id}
      onClick={onSelect}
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
            0{index + 1}
          </span>
          <h3
            className={`font-display text-xl sm:text-2xl md:text-3xl transition-colors duration-300 truncate sm:whitespace-normal ${
              isActive
                ? "text-[#174A32] font-semibold"
                : "text-[#18251D] group-hover:text-[#174A32]"
            }`}
          >
            {category.name}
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
        {category.tagline}
      </p>
    </div>
  );
}

export function PlantsSection() {
  const [activeId, setActiveId] = useState<string | null>(plantCategories[0].id);
  const containerRef = useRef<HTMLDivElement>(null);

  // Single focal card tracker on scroll: strictly one card pops up at a time on desktop & mobile
  useEffect(() => {
    if (typeof window === "undefined") return;

    let ticking = false;

    const updateFocalCard = () => {
      const container = containerRef.current;
      if (!container) return;

      const cards = container.querySelectorAll<HTMLElement>("[data-botanical-card-id]");
      if (!cards.length) return;

      const viewportHeight = window.innerHeight;
      const focalLine = viewportHeight * 0.45; // Golden reading position

      let closestId: string | null = null;
      let minDistance = Infinity;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom > viewportHeight * 0.18 && rect.top < viewportHeight * 0.78) {
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - focalLine);
          if (distance < minDistance) {
            minDistance = distance;
            closestId = card.getAttribute("data-botanical-card-id");
          }
        }
      });

      if (closestId) {
        setActiveId(closestId);
      }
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
      id="plants"
      className="py-28 md:py-36 bg-[#F8F7F1] relative overflow-hidden"
    >
      <div className="container-studio">
        {/* Section Heading */}
        <div className="mb-14 md:mb-20">
          <span className="eyebrow text-[#174A32]">06 / BOTANICAL CURATION</span>
          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="section-title text-[#18251D] max-w-[800px]">
              Selected by <br />
              <em className="italic text-[#174A32]">nature.</em>
            </h2>
            <p className="body-copy max-w-[380px] text-[#66736A]">
              Every botanical specimen is chosen for form, drought resilience, root behavior,
              and how gracefully it matures within your specific microclimate.
            </p>
          </div>
        </div>

        {/* Botanical Box Cards with Scroll Popup Effect (strictly one card active at a time) */}
        <div ref={containerRef} className="space-y-4 md:space-y-5">
          {plantCategories.map((cat, idx) => (
            <BotanicalCard
              key={cat.id}
              category={cat}
              index={idx}
              isActive={activeId === cat.id}
              onSelect={() => setActiveId((prev) => (prev === cat.id ? null : cat.id))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
