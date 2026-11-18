import logoStackedLight from "@/assets/logo-light.png";
import { ArrowUp } from "lucide-react";

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#174A32] text-[#FCFCF8] pt-20 pb-10 relative overflow-hidden">
      {/* Decorative ambient subtle green line across top */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8BDA5]/60 to-transparent" />

      <div className="container-studio">
        <div className="grid gap-12 lg:grid-cols-12 pb-16 border-b border-[#245C3A]">
          {/* Brand & Logo Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a
              href="#home"
              aria-label="Evergreen Landscapers Logo"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <img
                src={logoStackedLight}
                alt="Evergreen Landscapers"
                className="h-24 md:h-28 w-auto object-contain"
              />
            </a>

            <p className="font-display text-2xl md:text-3xl text-[#DCE8D8] mt-6 max-w-[340px] leading-snug">
              Where living nature meets exceptional architectural craft.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#A8BDA5] block mb-6">
              Studio Navigation
            </span>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-semibold">
              <li>
                <a
                  href="#home"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  About Studio
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  What We Create
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  Selected Work
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  Our Process
                </a>
              </li>
              <li>
                <a
                  href="#plants"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  Botanical Palette
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-[#FCFCF8]/80 hover:text-[#FCFCF8] transition-colors"
                >
                  Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#A8BDA5] block mb-6">
              Connect & Enquiries
            </span>
            <p className="text-xs text-[#FCFCF8]/75 leading-relaxed max-w-[280px]">
              Direct studio consultations for residential villas, private country estates, and sky terraces.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DCE8D8] hover:text-[#FCFCF8] transition-colors underline underline-offset-4"
              >
                Instagram
              </a>
              <span className="text-[#A8BDA5]/40">·</span>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DCE8D8] hover:text-[#FCFCF8] transition-colors underline underline-offset-4"
              >
                WhatsApp Direct
              </a>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="studio-button px-6 py-2.5 text-[10px] bg-[#FCFCF8] text-[#174A32] hover:bg-[#EEF5EB]"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8BDA5]/80">
          <p>© 2026 Evergreen Landscapers. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#FCFCF8] transition-colors group focus:outline-none"
          >
            <span>Back to top</span>
            <span className="p-1.5 rounded-full bg-[#245C3A] text-[#FCFCF8] group-hover:-translate-y-1 transition-transform">
              <ArrowUp size={13} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
