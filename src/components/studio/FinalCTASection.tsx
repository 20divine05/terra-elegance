import { ArrowUpRight, MessageCircle } from "lucide-react";
import ctaImg from "@/assets/cta-garden.jpg";

export function FinalCTASection() {
  return (
    <section className="relative min-h-[640px] md:min-h-[740px] flex items-center justify-center bg-[#174A32] text-[#FCFCF8] overflow-hidden">
      {/* Background Architectural Atmosphere Photo with deep green tint */}
      <img
        src={ctaImg}
        alt="Illuminated garden pavilion at dusk"
        className="image-cover absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none"
        loading="lazy"
      />

      {/* Ambient glowing organic green gradient circles */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[#245C3A]/50 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-20 -right-20 w-[450px] h-[450px] rounded-full bg-[#5F8F63]/30 blur-3xl pointer-events-none" />

      <div className="container-studio relative z-10 py-24 text-center max-w-[960px] mx-auto">
        <span className="eyebrow text-[#A8BDA5] mb-8 justify-center">
          YOUR NEXT CHAPTER OUTDOORS
        </span>

        {/* Large White Architectural Heading */}
        <h2 className="display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#FCFCF8] leading-[0.94] tracking-tight">
          Ready to grow <br />
          <em className="italic font-normal text-[#DCE8D8]">
            something beautiful?
          </em>
        </h2>

        <p className="mt-8 max-w-[540px] mx-auto text-base md:text-lg text-[#FCFCF8]/85 leading-relaxed">
          Whether designing an expansive estate ground or an intimate reflecting courtyard,
          every enduring landscape begins with a single conversation.
        </p>

        {/* Action Buttons with Expandable Borders */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#contact"
            data-cursor="start"
            className="studio-button bg-[#FCFCF8] text-[#174A32] hover:bg-[#EEF5EB] shadow-2xl transition-all"
          >
            Start your project <ArrowUpRight size={16} />
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="chat"
            className="studio-button border border-[#FCFCF8]/60 text-[#FCFCF8] bg-transparent hover:bg-[#FCFCF8]/15 hover:border-[#FCFCF8]"
          >
            <MessageCircle size={16} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
