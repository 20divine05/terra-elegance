import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoHorizontal from "@/assets/logo-horizontal.png";
import logoHorizontalLight from "@/assets/logo-horizontal-light.png";

const navItems = [
  "Home",
  "About",
  "Services",
  "Projects",
  "Process",
  "Plants",
  "Contact",
];

interface HeaderNavProps {
  introFinished: boolean;
}

export function HeaderNav({ introFinished }: HeaderNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && visible.target.id) {
          const id = visible.target.id;
          setActiveSection(id.charAt(0).toUpperCase() + id.slice(1));
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.5] }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.toLowerCase());
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isLightMode = !scrolled && !mobileOpen;

  return (
    <header
      className={`nav-shell ${scrolled ? "scrolled" : ""} ${mobileOpen ? "open" : ""} ${
        introFinished ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
      } transition-all duration-700`}
    >
      <div className="container-studio flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        {/* Company Official Logo */}
        <a
          href="#home"
          aria-label="Evergreen Landscapers, back to top"
          className="inline-flex items-center transition-opacity hover:opacity-85 focus-visible:outline-none"
        >
          <img
            src={isLightMode ? logoHorizontalLight : logoHorizontal}
            alt="Evergreen Landscapers Logo"
            className="h-10 md:h-12 w-auto max-w-[210px] md:max-w-[260px] object-contain transition-all duration-300"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main studio navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item;
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                data-cursor="navigate"
                className={`nav-link ${isActive ? "active font-bold" : ""}`}
              >
                {item}
              </a>
            );
          })}
        </nav>

        {/* Desktop Consultation CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            data-cursor="contact"
            className="nav-cta studio-button px-5 py-2.5 text-xs font-bold"
          >
            Get a consultation <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-inherit focus-visible:outline-none"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Luxury Full-Screen Mobile Drawer */}
      <nav
        aria-label="Mobile studio navigation"
        className={`lg:hidden overflow-hidden bg-[#FCFCF8] text-[#18251D] transition-all duration-500 ease-in-out ${
          mobileOpen ? "max-h-[calc(100svh-76px)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-studio flex flex-col py-8 border-t border-[#DCE8D8]">
          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between py-4 border-b border-[#DCE8D8]/70 font-display text-3xl hover:text-[#174A32] transition-colors"
            >
              <span>{item}</span>
              <span className="font-sans text-xs tracking-widest text-[#66736A]">
                0{index + 1}
              </span>
            </a>
          ))}

          <div className="mt-8 pt-4 flex flex-col gap-4">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="studio-button w-full bg-[#174A32] text-[#FCFCF8] hover:bg-[#245C3A]"
            >
              Get a consultation <ArrowUpRight size={16} />
            </a>
            <p className="text-xs text-[#66736A] tracking-wider uppercase text-center mt-2">
              Landscape Architecture & Garden Design
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
