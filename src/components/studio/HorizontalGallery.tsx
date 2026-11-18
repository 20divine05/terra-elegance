import { useEffect, useRef, useState } from "react";
import courtyardImg from "@/assets/project-courtyard.jpg";
import residenceImg from "@/assets/project-residence.jpg";
import terraceImg from "@/assets/project-terrace.jpg";
import estateImg from "@/assets/project-estate.jpg";
import heroImg from "@/assets/hero-garden.jpg";
import fountainProjectImg from "@/assets/project-fountain.jpg";
import waterFeatureImg from "@/assets/project-water-feature.jpg";
import courtyardFountainImg from "@/assets/project-courtyard-fountain.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

interface GalleryCard {
  id: string;
  num: string;
  title: string;
  location: string;
  image: string;
  theme: string;
}

const galleryItems: GalleryCard[] = [
  {
    id: "g1",
    num: "01",
    title: "Sanctuary Courtyard",
    location: "Kensington Villa",
    image: courtyardImg,
    theme: "Reflective Water & Stone",
  },
  {
    id: "g2",
    num: "02",
    title: "The Horizon Residence",
    location: "Coastal Panorama",
    image: residenceImg,
    theme: "Terraced Pools & Native Flora",
  },
  {
    id: "g3",
    num: "03",
    title: "The Tiered Water Court",
    location: "Heritage Villa Estate",
    image: fountainProjectImg,
    theme: "Handcrafted Tiered Limestone Fountain",
  },
  {
    id: "g4",
    num: "04",
    title: "The Urban Canopy",
    location: "Highland Penthouse",
    image: terraceImg,
    theme: "Wind-sculpted Sky Garden",
  },
  {
    id: "g5",
    num: "05",
    title: "The Cascade Pavilion",
    location: "Contemporary Residence",
    image: waterFeatureImg,
    theme: "Architectural Split-Face Water Wall",
  },
  {
    id: "g6",
    num: "06",
    title: "Manor Grounds",
    location: "Private Arboretum",
    image: estateImg,
    theme: "Preserved Ancient Oak Lawns",
  },
  {
    id: "g7",
    num: "07",
    title: "The Cloister Fountain",
    location: "Mediterranean Villa",
    image: courtyardFountainImg,
    theme: "Circular Stone Basin & Arched Jets",
  },
  {
    id: "g8",
    num: "08",
    title: "Glass Pavilion Garden",
    location: "Architectural Retreat",
    image: heroImg,
    theme: "Subtle Dusk Lighting & Meadows",
  },
];

export function HorizontalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [currentProgress, setCurrentProgress] = useState(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // Desktop GSAP Horizontal scroll pinning
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      const media = window.matchMedia("(min-width: 1024px)");
      if (!media.matches) return;

      const scrollDistance = track.scrollWidth - window.innerWidth + 120;

      const tween = gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scrollDistance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressLineRef.current) {
              progressLineRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const activeStep = Math.min(
              galleryItems.length,
              Math.max(1, Math.ceil(self.progress * galleryItems.length))
            );
            setCurrentProgress(activeStep);
          },
        },
      });

      return () => tween.kill();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-36 bg-[#F8F7F1] relative overflow-hidden"
    >
      <div className="container-studio mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="eyebrow text-[#174A32]">GALLERY COLLECTION</span>
          <h2 className="section-title text-[#18251D] mt-4">
            Curated <em className="italic text-[#174A32]">panoramas.</em>
          </h2>
        </div>

        {/* Progress Bar & Counter (Desktop) */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="text-xs font-mono font-bold tracking-widest text-[#174A32]">
            {String(currentProgress).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}
          </div>
          <div className="w-36 h-[2px] bg-[#DCE8D8] relative overflow-hidden">
            <div
              ref={progressLineRef}
              className="absolute inset-y-0 left-0 w-full bg-[#174A32] origin-left"
              style={{ transform: "scaleX(0.2)" }}
            />
          </div>
        </div>
      </div>

      {/* Horizontal Cards Track (Pinned on desktop, touch scroll on mobile) */}
      <div
        ref={trackRef}
        className="flex gap-6 md:gap-10 px-4 md:px-12 lg:px-20 overflow-x-auto lg:overflow-x-visible no-scrollbar pb-6"
        style={{ willChange: "transform" }}
      >
        {galleryItems.map((item) => (
          <div
            key={item.id}
            data-cursor="view project"
            className="w-[300px] sm:w-[420px] lg:w-[580px] shrink-0 group relative overflow-hidden rounded-sm bg-[#EEF5EB] shadow-md transition-transform duration-500 hover:-translate-y-2"
          >
            {/* Image Container */}
            <div className="h-[380px] sm:h-[460px] lg:h-[560px] w-full overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="image-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18251D]/80 via-transparent to-transparent pointer-events-none" />

              {/* Number Badge */}
              <span className="absolute top-6 left-6 font-display text-4xl text-[#FCFCF8]/90 drop-shadow-md">
                {item.num}
              </span>

              {/* Caption Overlay */}
              <div className="absolute bottom-6 inset-x-6 flex items-end justify-between text-[#FCFCF8]">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#DCE8D8]">
                    {item.theme}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#FCFCF8]/75 mt-0.5">
                    {item.location}
                  </p>
                </div>
                <span className="p-2.5 rounded-full bg-[#FCFCF8] text-[#174A32] shadow-lg group-hover:scale-110 transition-transform">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
