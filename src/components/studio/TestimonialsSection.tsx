import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  role: string;
  location: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Evergreen transformed our hillside property into a private sanctuary. The balance of native stone, whispering trees, and architectural water elements makes every morning feel like waking in a luxury retreat.",
    client: "Lord & Lady Sterling",
    role: "Private Country Estate",
    location: "Cotswolds Residence",
  },
  {
    id: "t2",
    quote:
      "The sensitivity to natural light and shadow in our courtyard garden is remarkable. Evergreen didn't just plant a garden; they extended our living room into the open air with extraordinary craft.",
    client: "Julian & Elena Vance",
    role: "Villa Transformation",
    location: "Kensington Enclave",
  },
  {
    id: "t3",
    quote:
      "Our penthouse sky terrace faced harsh winds and limited soil depth. Evergreen engineered a microclimate oasis with layered specimen planting that has thrived through every season with effortless elegance.",
    client: "Dr. Marcus Chen",
    role: "Sky Garden Architecture",
    location: "Metropolitan Penthouse",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-28 md:py-36 bg-[#FCFCF8] relative overflow-hidden border-t border-[#DCE8D8]">
      <div className="container-studio">
        <div className="max-w-[1000px] mx-auto">
          {/* Eyebrow */}
          <div className="flex items-center justify-between mb-12">
            <span className="eyebrow text-[#174A32]">08 / CLIENT PERSPECTIVES</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                data-cursor="prev"
                className="p-3 rounded-full border border-[#DCE8D8] text-[#174A32] hover:bg-[#EEF5EB] transition-colors"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                data-cursor="next"
                className="p-3 rounded-full border border-[#DCE8D8] text-[#174A32] hover:bg-[#EEF5EB] transition-colors"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Large Editorial Quotation */}
          <div className="relative min-h-[280px] md:min-h-[240px]">
            <Quote
              size={64}
              className="text-[#DCE8D8] absolute -top-8 -left-8 md:-left-12 pointer-events-none opacity-50"
            />
            <p className="font-display text-2xl sm:text-3xl md:text-5xl text-[#18251D] leading-[1.3] font-normal transition-opacity duration-500">
              "{current.quote}"
            </p>

            <div className="mt-10 pt-6 border-t border-[#DCE8D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-display text-xl text-[#174A32] font-semibold block">
                  {current.client}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#66736A]">
                  {current.role} · {current.location}
                </span>
              </div>
              <div className="text-xs font-mono font-bold text-[#5F8F63]">
                0{currentIndex + 1} / 0{testimonials.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
