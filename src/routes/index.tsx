import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-garden.jpg";
import courtyard from "@/assets/project-courtyard.jpg";
import residence from "@/assets/project-residence.jpg";
import terrace from "@/assets/project-terrace.jpg";
import estate from "@/assets/project-estate.jpg";
import planting from "@/assets/planting-garden.jpg";
import cta from "@/assets/cta-garden.jpg";
import before from "@/assets/site-before.jpg";
import brandLogo from "@/assets/evergreen-full.png.asset.json";
import headerLogo from "@/assets/evergreen-header.png.asset.json";

const nav = ["Home", "About", "Services", "Projects", "Process", "Plants", "Contact"];
const services = [
  ["Landscape Design & Planning", "Thoughtful concepts shaped around architecture, place and the way you live."],
  ["Garden Development", "Careful ground preparation, planting and finishing from the first line to the last detail."],
  ["Lawn Installation", "Beautiful, enduring green spaces established with the right foundation."],
  ["Plantation & Plant Supply", "A considered selection of plants chosen for form, texture and long-term growth."],
  ["Irrigation Systems", "Efficient watering strategies that support healthy landscapes with less waste."],
  ["Landscape Maintenance", "Seasonal care that allows a garden to mature gracefully over time."],
  ["Hardscape & Outdoor Spaces", "Paths, terraces and architectural elements that extend life outdoors."],
  ["Vertical & Terrace Gardens", "Layered greenery for compact, elevated and unexpected spaces."],
  ["Water Features", "Quiet moments of movement and reflection integrated into the landscape."],
  ["Outdoor Lighting", "Subtle illumination that reveals the garden after dark."],
  ["Plant Health & Pest Management", "Attentive, considered care for resilient planting."],
  ["MEP Planning & Execution", "Coordinated technical planning for seamless outdoor environments."],
];
const projects = [
  { title: "The Courtyard", type: "Residential garden", image: courtyard, shape: "tall", alt: "Modern planted courtyard with a tree and reflecting pool" },
  { title: "The Garden Residence", type: "Villa landscape", image: residence, shape: "wide", alt: "Contemporary home with a landscaped pool garden" },
  { title: "Above the City", type: "Terrace garden", image: terrace, shape: "wide", alt: "Urban terrace with specimen trees and natural stone" },
  { title: "The Open Estate", type: "Private landscape", image: estate, shape: "wide", alt: "Expansive estate lawn framed by mature trees" },
] as const;
const process = [
  ["Consultation", "We listen first: to your space, your needs and the life you want to live outdoors."],
  ["Site analysis", "We study light, soil, drainage, architecture and the character of the site."],
  ["Design", "We develop a cohesive landscape concept with materials and planting in balance."],
  ["Execution", "Our approach brings every element together with attention to craft and detail."],
  ["Ongoing care", "A landscape is alive. We help it establish, evolve and thrive."],
];
const plants = ["Indoor Plants", "Outdoor Plants", "Ornamental Plants", "Flowering Plants", "Palms", "Shrubs", "Trees", "Ground Covers"];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Evergreen Landscapers | Premium Landscaping & Garden Design" },
    { name: "description", content: "Evergreen Landscapers creates premium residential and commercial landscapes, gardens, lawns and outdoor spaces with thoughtful design and professional execution." },
    { property: "og:title", content: "Evergreen Landscapers | Premium Landscaping & Garden Design" },
    { property: "og:description", content: "Thoughtfully designed landscapes that bring together nature, architecture and everyday living." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Mark({ light = false }: { light?: boolean }) {
  return <a href="#home" aria-label="Evergreen Landscapers, back to top" className={`brand-logo ${light ? "brand-logo-light" : ""}`}>
    <img src={headerLogo.url} alt="Evergreen Landscapers" width={1085} height={370} />
  </a>;
}
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 55);
    scroll(); window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id.charAt(0).toUpperCase() + visible.target.id.slice(1));
    }, { rootMargin: "-20% 0px -65% 0px" });
    nav.forEach(item => { const element = document.getElementById(item.toLowerCase()); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <header className={`nav-shell ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
    <div className="container-studio flex h-[76px] items-center justify-between gap-6 lg:h-[86px]">
      <Mark light={!scrolled && !open} />
      <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:gap-8 lg:flex">{nav.map(item => <a key={item} className={`nav-link ${active === item ? "active" : ""}`} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
      <Button asChild variant="ghost" className="nav-cta studio-button hidden lg:inline-flex"><a href="#contact">Get a consultation <ArrowUpRight size={15}/></a></Button>
      <Button variant="ghost" size="icon" className="lg:hidden text-inherit hover:bg-transparent" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={27}/> : <Menu size={27}/>}</Button>
    </div>
    <nav aria-label="Mobile navigation" className={`lg:hidden overflow-hidden bg-background text-foreground transition-[max-height,opacity] duration-500 ${open ? "max-h-[calc(100svh-76px)] opacity-100" : "max-h-0 opacity-0"}`}>
      <div className="container-studio flex flex-col border-t border-border py-5">{nav.map((item, index) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-3 font-display text-[32px]"><span>{item}</span><span className="font-sans text-[10px] text-muted-foreground">0{index + 1}</span></a>)}</div>
    </nav>
  </header>;
}
function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <span className={`eyebrow ${className}`}>{children}</span>; }
function SectionHeading({ label, title, detail }: { label: string; title: React.ReactNode; detail?: string }) { return <div data-reveal className="mb-10 md:mb-16"><Label className="text-primary">{label}</Label><div className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><h2 className="section-title max-w-[900px]">{title}</h2>{detail && <p className="body-copy max-w-[330px] shrink-0">{detail}</p>}</div></div>; }
function Opening() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(false); return; }
    if (window.location.hash && window.location.hash !== "#home") { setVisible(false); return; }
    const timer = window.setTimeout(() => setVisible(false), 2250);
    return () => window.clearTimeout(timer);
  }, []);
  return visible ? <div className="opening-screen" aria-hidden="true"><div className="opening-logo"><img src={brandLogo.url} alt="" width={1195} height={935} /></div><div className="opening-rule" /></div> : null;
}
function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    elements.forEach(element => observer.observe(element));
    return () => { observer.disconnect(); document.documentElement.classList.remove("motion-ready"); };
  }, []);
  return null;
}
function EnquiryForm() {
  const [prepared, setPrepared] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(data.entries());
    const message = `Evergreen Landscapers consultation enquiry\n\nName: ${values['name']}\nPhone: ${values['phone']}\nEmail: ${values['email']}\nProject type: ${values['projectType']}\nLocation: ${values['location']}\n\n${values['message']}`;
    setPrepared(message); setCopied(false);
    try { await navigator.clipboard.writeText(message); setCopied(true); } catch { setError("Copy the enquiry below to share it when contact details are available."); }
  }
  return <div>
    <form onSubmit={submit} className="grid gap-x-10 md:grid-cols-2">
      <label className="sr-only" htmlFor="name">Name</label><input className="field" id="name" name="name" type="text" autoComplete="name" placeholder="Your name *" required />
      <label className="sr-only" htmlFor="phone">Phone</label><input className="field" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number *" required minLength={7}/>
      <label className="sr-only" htmlFor="email">Email</label><input className="field" id="email" name="email" type="email" autoComplete="email" placeholder="Email address *" required />
      <label className="sr-only" htmlFor="projectType">Project type</label><select id="projectType" name="projectType" className="field" required defaultValue=""><option value="" disabled>Project type *</option><option>Residential landscape</option><option>Commercial landscape</option><option>Garden design</option><option>Maintenance</option><option>Other</option></select>
      <label className="sr-only" htmlFor="location">Location</label><input className="field md:col-span-2" id="location" name="location" placeholder="Project location *" required />
      <label className="sr-only" htmlFor="message">Message</label><textarea className="field md:col-span-2 min-h-32 resize-y" id="message" name="message" placeholder="Tell us about your space *" required minLength={10}/>
      <div className="md:col-span-2 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center"><Button type="submit" className="studio-button bg-primary text-primary-foreground hover:bg-foreground">Prepare enquiry <ArrowUpRight size={16}/></Button><p className="text-xs leading-relaxed text-muted-foreground max-w-[320px]">Contact details have not been supplied yet. This prepares a copy of your enquiry; it does not send it.</p></div>
    </form>
    {prepared && <div role="status" className="mt-6 border-l-2 border-primary bg-secondary p-5 text-sm"><p className="font-semibold text-primary">{copied ? "Enquiry copied to clipboard." : "Your enquiry is ready."}</p><p className="mt-1 text-muted-foreground">It has not been sent. Contact information will be added when available.</p>{error && <p className="mt-2 text-muted-foreground">{error}</p>}<details className="mt-3"><summary className="cursor-pointer underline underline-offset-4">View your enquiry</summary><pre className="mt-3 whitespace-pre-wrap font-sans text-xs">{prepared}</pre></details><Button variant="outline" className="mt-4 studio-button" onClick={async () => { try { await navigator.clipboard.writeText(prepared); setCopied(true); setError(""); } catch { setError("Clipboard is unavailable. Select and copy the message above."); } }}>Copy again</Button></div>}
  </div>;
}
function Comparison() {
  const [value, setValue] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  function move(clientX: number) { const rect = ref.current?.getBoundingClientRect(); if (rect) setValue(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))); }
  return <div ref={ref} className="relative aspect-[1.25] md:aspect-[2.2] w-full overflow-hidden select-none touch-none" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }} onPointerMove={e => { if (e.buttons) move(e.clientX); }}>
    <img src={estate} alt="Illustrative landscaped garden concept after transformation" loading="lazy" width={1408} height={1104} className="image-cover absolute inset-0"/>
    <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}><img src={before} alt="Illustrative existing garden before transformation" loading="lazy" width={1408} height={912} className="image-cover absolute inset-0"/></div>
    <span className="absolute left-4 top-4 bg-background px-3 py-2 text-[10px] font-bold uppercase tracking-widest md:left-8 md:top-8">Existing space</span><span className="absolute right-4 top-4 bg-background px-3 py-2 text-[10px] font-bold uppercase tracking-widest md:right-8 md:top-8">Landscape vision</span>
    <div className="absolute inset-y-0 w-[2px] bg-background pointer-events-none" style={{ left: `${value}%` }}><span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 rounded-full bg-background text-primary shadow-lg"><ChevronLeft size={15}/><ChevronRight size={15}/></span></div>
    <input aria-label="Compare existing space and landscape vision" type="range" min="0" max="100" value={value} onChange={e => setValue(Number(e.target.value))} className="absolute inset-x-0 bottom-0 w-full h-11 opacity-0 cursor-ew-resize" />
  </div>;
}
function Index() {
  const [showAll, setShowAll] = useState(false);
  return <><Opening/><ScrollMotion/><Header/><main>
    <section id="home" className="hero flex items-center">
      <div className="hero-media"><img src={hero} alt="Architectural garden with mature trees, natural stone and a modern villa" width={1600} height={1104} fetchPriority="high" className="image-cover" /></div>
      <div className="container-studio relative pt-24"><Label className="reveal text-primary-foreground">Evergreen Landscapers</Label><h1 className="display hero-title reveal mt-6" style={{ animationDelay: ".1s" }}>Outdoor spaces,<br/><em className="font-normal">beautifully lived.</em></h1><p className="reveal mt-7 max-w-[520px] text-[15px] leading-[1.8] text-primary-foreground/90 md:text-lg" style={{ animationDelay: ".2s" }}>Thoughtfully designed landscapes that bring together nature, architecture and everyday living.</p><div className="reveal mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}><Button asChild className="studio-button bg-background text-primary hover:bg-secondary"><a href="#projects">Explore our work <ArrowUpRight size={16}/></a></Button><Button asChild variant="outline" className="studio-button border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href="#contact">Start a conversation <ArrowRight size={16}/></a></Button></div></div>
      <div className="container-studio absolute inset-x-0 bottom-8 hidden items-end justify-between text-[10px] font-semibold uppercase tracking-[.2em] md:flex"><a href="#about" className="flex items-center gap-4 transition-opacity hover:opacity-70">Scroll to explore <ArrowDown size={15}/></a><span>Design · Build · Care</span></div>
    </section>
    <section id="about" className="py-24 md:py-36"><div className="container-studio grid items-center gap-12 lg:grid-cols-[1fr_1.02fr] lg:gap-20"><div data-reveal className="order-2 lg:order-1"><Label className="text-primary">01 / About Evergreen</Label><h2 className="section-title mt-7">Not just gardens.<br/><em>Places to belong.</em></h2><p className="body-copy mt-8 max-w-[510px]">We bring landscape design, horticulture and craftsmanship together to create outdoor environments that feel deeply connected to their surroundings — and to the people who inhabit them.</p><p className="body-copy mt-4 max-w-[510px]">From the first sketch to the final planting, we believe the most memorable spaces are both beautiful and made to last.</p><a href="#process" className="mt-9 inline-flex items-center gap-4 border-b border-primary pb-2 text-[11px] font-bold uppercase tracking-[.14em] text-primary transition-[gap] hover:gap-6">Our approach <ArrowUpRight size={16}/></a></div><div data-reveal className="order-1 lg:order-2 relative h-[420px] md:h-[650px]"><img src={courtyard} alt="Sculptural tree and reflecting pool in a contemporary courtyard" width={1200} height={1456} loading="lazy" className="image-cover"/><span className="absolute bottom-0 right-0 bg-background px-5 py-4 text-[10px] font-semibold uppercase tracking-widest">Nature in every detail</span></div></div></section>
    <section id="services" className="bg-paper py-24 md:py-32"><div className="container-studio"><SectionHeading label="02 / What we do" title={<>One vision. <em>Every detail.</em></>} detail="From concept to completion, we shape landscapes that feel effortless and enduring."/><div className="grid gap-x-10 lg:grid-cols-2">{services.map(([title, description], index) => <a href="#contact" data-reveal className="service-row grid min-h-[120px] grid-cols-[42px_1fr_22px] items-start gap-4 py-6 md:gap-6" key={title}><span className="pt-2 text-[11px] font-semibold text-sage">{String(index + 1).padStart(2,"0")}</span><div><h3 className="font-display text-[27px] leading-tight md:text-[32px]">{title}</h3><p className="mt-2 max-w-[410px] text-[13px] leading-relaxed text-muted-foreground">{description}</p></div><ArrowUpRight className="mt-2 text-primary" size={19}/></a>)}</div></div></section>
    <section id="projects" className="py-24 md:py-32"><div className="container-studio"><SectionHeading label="03 / Selected work" title={<>Landscapes with <em>lasting presence.</em></>} detail="A visual exploration of the spaces, textures and experiences that inspire our work."/><p className="mb-6 text-[11px] text-muted-foreground">Concept imagery shown for illustration; project details will be added when available.</p><div data-reveal className="grid gap-5 md:grid-cols-2"><div className="grid gap-5"><ProjectTile project={projects[0]} height="h-[500px] md:h-[760px]"/><ProjectTile project={projects[2]} height="h-[330px] md:h-[450px]"/></div><div className="grid gap-5 md:pt-20"><ProjectTile project={projects[1]} height="h-[330px] md:h-[450px]"/><ProjectTile project={projects[3]} height="h-[500px] md:h-[760px]"/></div></div><div className="mt-12 flex justify-end"><Button variant="outline" className="studio-button border-primary text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "Explore the collection"} <ArrowUpRight size={16}/></Button></div>{showAll && <div className="mt-7 border-t border-border pt-7 text-sm leading-relaxed text-muted-foreground">More completed project photography and location details will appear here once supplied.</div>}</div></section>
    <section className="relative min-h-[540px] overflow-hidden text-primary-foreground md:min-h-[660px]"><img src={residence} alt="Landscaped residence with pool and established planting" width={1408} height={1056} loading="lazy" className="image-cover absolute inset-0"/><div className="absolute inset-0 bg-foreground/40"/><div className="container-studio relative flex min-h-[540px] flex-col justify-end pb-16 md:min-h-[660px] md:pb-20"><Label>Design perspective / 01</Label><h2 className="display mt-6 max-w-[650px] text-[64px] md:text-[105px]">A quieter kind<br/>of luxury.</h2><p className="mt-5 max-w-[450px] text-[15px] leading-relaxed">Natural textures, layered greenery and space to truly enjoy the outdoors.</p></div></section>
    <section id="process" className="py-24 md:py-32"><div className="container-studio"><SectionHeading label="04 / Our process" title={<>From vision <em>to landscape.</em></>} detail="An intentional journey, thoughtfully considered at every stage."/><div data-reveal className="grid border-t border-border md:grid-cols-5">{process.map(([title, description], index) => <div className="border-b border-border py-7 pr-5 md:min-h-[270px] md:border-b-0 md:border-r md:pl-5 md:first:pl-0 md:last:border-r-0" key={title}><span className="font-display text-[48px] leading-none text-sage">0{index + 1}</span><h3 className="mt-7 text-[11px] font-bold uppercase tracking-[.16em]">{title}</h3><p className="mt-3 max-w-[230px] text-[13px] leading-[1.75] text-muted-foreground">{description}</p></div>)}</div></div></section>
    <section id="plants" className="bg-paper py-24 md:py-32"><div className="container-studio grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-24"><div data-reveal><Label className="text-primary">05 / Planting palette</Label><h2 className="section-title mt-7">Nature,<br/><em>carefully selected.</em></h2><p className="body-copy mt-7 max-w-[500px]">From quiet ground covers to statement trees, every plant is chosen for how it belongs to its environment — today, and as it grows.</p><div className="mt-9 grid grid-cols-2 gap-x-6 border-t border-border">{plants.map((plant, i) => <div key={plant} className="flex items-center gap-3 border-b border-border py-4 text-[12px] font-medium"><span className="text-sage">0{i+1}</span>{plant}</div>)}</div><a href="#contact" className="mt-8 inline-flex items-center gap-4 border-b border-primary pb-2 text-[11px] font-bold uppercase tracking-[.14em] text-primary transition-[gap] hover:gap-6">Discuss your planting <ArrowUpRight size={16}/></a></div><div data-reveal className="h-[460px] md:h-[680px]"><img src={planting} alt="Layered white flowering plants and grasses along a garden path" width={1200} height={1456} loading="lazy" className="image-cover"/></div></div></section>
    <section className="py-24 md:py-32"><div className="container-studio grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24"><div data-reveal className="h-[470px] md:h-[690px]"><img src={estate} alt="Mature trees, planted borders and a stone walkway in an estate garden" width={1408} height={1104} loading="lazy" className="image-cover"/></div><div data-reveal className="self-center"><Label className="text-primary">06 / The Evergreen approach</Label><h2 className="section-title mt-7">A landscape<br/>made <em>for living.</em></h2><div className="mt-9 space-y-0">{[["Thoughtful design", "Every landscape begins with the space, its architecture and the way you live."],["Considered planting", "Plants are selected with attention to climate, soil, texture and long-term growth."],["Crafted execution", "From groundwork to finishing, each stage deserves care and precision."],["Ongoing care", "Good landscapes grow better with attention over time."]].map(([title, text]) => <div className="grid grid-cols-[28px_1fr] gap-3 border-t border-border py-5" key={title}><Check className="mt-1 text-primary" size={17}/><div><h3 className="font-display text-[27px]">{title}</h3><p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{text}</p></div></div>)}</div></div></div></section>
    <section className="bg-paper py-24 md:py-32"><div className="container-studio"><SectionHeading label="07 / Reimagine the space" title={<>See what <em>could be.</em></>} detail="Drag to compare an existing space with an illustrative landscape vision."/><div data-reveal><Comparison/></div><p className="mt-4 text-[11px] text-muted-foreground">Illustrative comparison only. Images do not depict the same property or an Evergreen project.</p></div></section>
    <section className="relative flex min-h-[550px] items-center overflow-hidden text-primary-foreground md:min-h-[660px]"><img src={cta} alt="Illuminated garden pavilion surrounded by mature trees at dusk" width={1600} height={1008} loading="lazy" className="image-cover absolute inset-0"/><div className="absolute inset-0 bg-foreground/45"/><div data-reveal className="container-studio relative py-24"><Label>Your next chapter outdoors</Label><h2 className="display mt-7 max-w-[800px] text-[67px] md:text-[112px]">Your outdoor space<br/><em>deserves more.</em></h2><p className="mt-6 max-w-[450px] text-[16px] leading-relaxed">Let’s create a landscape that feels as natural as it looks beautiful.</p><Button asChild className="studio-button mt-9 bg-background text-primary hover:bg-secondary"><a href="#contact">Start your project <ArrowUpRight size={16}/></a></Button></div></section>
    <section id="contact" className="py-24 md:py-32"><div className="container-studio grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-24"><div data-reveal><Label className="text-primary">08 / Get in touch</Label><h2 className="section-title mt-7">Let's create<br/><em>something beautiful.</em></h2><p className="body-copy mt-7 max-w-[440px]">Tell us a little about your space and what you have in mind. The best landscapes begin with a conversation.</p><div className="mt-12 border-t border-border pt-6 text-sm"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-sage">Contact information</p><p className="mt-4 leading-relaxed text-muted-foreground">Phone, email, location and social links will be added when provided.</p></div></div><div data-reveal className="pt-2"><EnquiryForm/></div></div></section>
  </main><footer className="bg-primary pt-16 pb-7 text-primary-foreground"><div className="container-studio"><div className="grid gap-12 border-b border-primary-foreground/25 pb-16 md:grid-cols-[1.5fr_1fr_1fr]"><div><Mark light/><p className="mt-7 max-w-[290px] font-display text-[29px] leading-tight">Where nature meets exceptional design.</p></div><div><h3 className="text-[10px] font-bold uppercase tracking-[.2em] opacity-60">Explore</h3><div className="mt-6 grid grid-cols-2 gap-3 text-[13px]">{nav.map(item => <a key={item} className="transition-opacity hover:opacity-60" href={`#${item.toLowerCase()}`}>{item}</a>)}</div></div><div><h3 className="text-[10px] font-bold uppercase tracking-[.2em] opacity-60">Our practice</h3><div className="mt-6 flex flex-col gap-3 text-[13px]"><a href="#services">Landscape design</a><a href="#services">Garden development</a><a href="#services">Planting & care</a><a href="#contact">Start a conversation ↗</a></div></div></div><div className="flex flex-col justify-between gap-4 pt-6 text-[11px] opacity-65 sm:flex-row"><p>© 2026 Evergreen Landscapers. All rights reserved.</p><a href="#home" className="flex items-center gap-2 hover:opacity-70">Back to top ↑</a></div></div></footer></>;
}
function ProjectTile({ project, height }: { project: typeof projects[number]; height: string }) { return <a href="#contact" aria-label={`Enquire about ${project.title} inspired landscapes`} className={`project-tile ${height}`}><img src={project.image} alt={project.alt} loading="lazy" width={project.shape === "tall" ? 1200 : 1408} height={project.shape === "tall" ? 1456 : 1104} className="image-cover"/><div className="project-caption flex items-end justify-between gap-3"><div><span className="text-[10px] font-semibold uppercase tracking-[.2em] opacity-85">{project.type}</span><h3 className="mt-1 font-display text-[34px] md:text-[43px]">{project.title}</h3></div><ArrowUpRight size={22}/></div></a>; }
