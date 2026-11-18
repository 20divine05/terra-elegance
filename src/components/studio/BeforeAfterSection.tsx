import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import beforeImg from "@/assets/transformation-before.jpg";
import afterImg from "@/assets/transformation-after.jpg";

export function BeforeAfterSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(100, Math.max(0, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    handleMove(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  return (
    <section
      id="transformation"
      className="py-28 md:py-36 bg-[#EEF5EB] relative overflow-hidden"
    >
      <div className="container-studio">
        {/* Section Header */}
        <div className="mb-14 md:mb-20 text-center max-w-[800px] mx-auto">
          <span className="eyebrow text-[#174A32]">04 / TRANSFORMATION</span>
          <h2 className="section-title text-[#18251D] mt-4">
            From potential <br />
            <em className="italic text-[#174A32]">to possibility.</em>
          </h2>
          <p className="body-copy text-base mt-4 text-[#66736A]">
            Drag the divider to observe how thoughtful grading, soil conditioning,
            architectural hardscape and mature plantings transform raw terrain into an enduring outdoor sanctuary.
          </p>
        </div>

        {/* Draggable Comparison Card */}
        <div
          ref={containerRef}
          data-cursor="drag"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          className="relative aspect-[1.3] md:aspect-[16/9] w-full max-w-[1240px] mx-auto overflow-hidden select-none touch-none rounded-sm shadow-2xl bg-[#FCFCF8] cursor-ew-resize"
        >
          {/* AFTER IMAGE (Transformed Landscape Vision) */}
          <img
            src={afterImg}
            alt="Illustrative landscaped garden concept after transformation"
            className="image-cover absolute inset-0 pointer-events-none"
            loading="lazy"
          />

          {/* BEFORE IMAGE (Clipped with clipPath) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={beforeImg}
              alt="Illustrative existing garden before transformation"
              className="image-cover absolute inset-0 pointer-events-none"
              loading="lazy"
            />
          </div>

          {/* Before & After Badges */}
          <span className="absolute left-6 top-6 bg-[#FCFCF8]/90 backdrop-blur-sm px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#18251D] shadow-sm">
            Existing Terrain
          </span>
          <span className="absolute right-6 top-6 bg-[#174A32]/90 backdrop-blur-sm px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#FCFCF8] shadow-sm">
            Evergreen Landscape Vision
          </span>

          {/* Draggable Divider Line & Green Circular Handle */}
          <div
            className="absolute inset-y-0 w-[2px] bg-[#FCFCF8] pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-[#174A32] text-[#FCFCF8] comparison-slider-handle border-2 border-[#FCFCF8]">
              <ChevronLeft size={16} />
              <ChevronRight size={16} />
            </div>
          </div>

          {/* Hidden range input for keyboard / screen reader accessibility */}
          <input
            aria-label="Compare existing space and landscape vision"
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-x-0 bottom-0 w-full h-12 opacity-0 cursor-ew-resize"
          />
        </div>

        <p className="text-center mt-6 text-xs text-[#66736A] tracking-wider uppercase">
          Illustrative comparison only. Concept imagery shown to demonstrate potential.
        </p>
      </div>
    </section>
  );
}
