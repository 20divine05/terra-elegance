import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

export function ContactSection() {
  const [prepared, setPrepared] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(data.entries());

    const message = `Evergreen Landscapers Consultation Enquiry\n\nName: ${values["name"]}\nPhone: ${values["phone"]}\nEmail: ${values["email"]}\nProject Type: ${values["projectType"]}\nLocation: ${values["location"]}\n\nVision Details:\n${values["message"]}`;

    setPrepared(message);
    setCopied(false);

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setError(
        "Copy your enquiry details below to share when direct studio contact channels are finalized."
      );
    }
  }

  return (
    <section
      id="contact"
      className="py-28 md:py-40 bg-[#FCFCF8] relative overflow-hidden"
    >
      <div className="container-studio">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20 items-start">
          {/* Left Column: Heading & Studio Details */}
          <div className="lg:col-span-5">
            <span className="eyebrow text-[#174A32]">09 / GET IN TOUCH</span>
            <h2 className="section-title text-[#18251D] mt-6">
              Let's create <br />
              <em className="italic text-[#174A32]">something beautiful.</em>
            </h2>

            <p className="body-copy text-base md:text-lg text-[#66736A] mt-8 leading-[1.85] max-w-[480px]">
              Tell us about your space, architectural inspirations, and seasonal desires.
              The most rewarding landscapes begin with an unhurried conversation.
            </p>

            <div className="mt-12 pt-8 border-t border-[#DCE8D8] space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#5F8F63] block">
                  Studio Consultations
                </span>
                <p className="font-display text-xl text-[#18251D] mt-1">
                  Private Estates · Urban Terraces · Villa Architecture
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#5F8F63] block">
                  Practice Coordinates
                </span>
                <p className="text-sm text-[#66736A] mt-1">
                  Evergreen Studio & Botanical Nursery
                </p>
                <p className="text-xs text-[#66736A]/75 mt-0.5">
                  Direct contact details will be finalized shortly.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Luxury Form */}
          <div className="lg:col-span-7 bg-[#EEF5EB]/60 p-8 sm:p-12 md:p-16 border border-[#DCE8D8] rounded-sm shadow-sm">
            <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {/* Name */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#18251D] mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Eleanor Vance"
                  className="field-lux"
                />
              </div>

              {/* Phone */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="phone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#18251D] mb-2"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+44 20 7946 0958"
                  className="field-lux"
                />
              </div>

              {/* Email */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#18251D] mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="eleanor@vance-estate.com"
                  className="field-lux"
                />
              </div>

              {/* Project Type */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="projectType"
                  className="block text-xs font-bold uppercase tracking-wider text-[#18251D] mb-2"
                >
                  Project Type *
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  required
                  defaultValue=""
                  className="field-lux cursor-pointer"
                >
                  <option value="" disabled>
                    Select project typology
                  </option>
                  <option value="Residential Villa Landscape">
                    Residential Villa Landscape
                  </option>
                  <option value="Private Country Estate">
                    Private Country Estate
                  </option>
                  <option value="Urban Terrace / Sky Garden">
                    Urban Terrace / Sky Garden
                  </option>
                  <option value="Courtyard & Pool Transformation">
                    Courtyard & Pool Transformation
                  </option>
                  <option value="Bespoke Botanical Stewardship">
                    Bespoke Botanical Stewardship
                  </option>
                </select>
              </div>

              {/* Location */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="location"
                  className="block text-xs font-bold uppercase tracking-wider text-[#18251D] mb-2"
                >
                  Property Location *
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  placeholder="e.g. Surrey, United Kingdom"
                  className="field-lux"
                />
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#18251D] mb-2"
                >
                  Tell us about your space & vision *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  minLength={10}
                  placeholder="Describe your property topography, family lifestyle needs, and architectural aesthetic..."
                  className="field-lux resize-y min-h-[110px]"
                />
              </div>

              {/* Submit Button */}
              <div className="sm:col-span-2 mt-4 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#DCE8D8]">
                <button
                  type="submit"
                  data-cursor="submit"
                  className="studio-button bg-[#174A32] text-[#FCFCF8] hover:bg-[#245C3A] shadow-xl"
                >
                  Request a consultation <ArrowUpRight size={16} />
                </button>
                <p className="text-[11px] text-[#66736A] max-w-[280px] leading-relaxed">
                  Submitting prepares and copies your complete consultation dossier directly to your clipboard.
                </p>
              </div>
            </form>

            {/* Prepared Message Feedback Modal / Box */}
            {prepared && (
              <div
                role="status"
                className="mt-8 p-6 bg-[#FCFCF8] border-l-4 border-[#174A32] shadow-lg animate-in fade-in duration-300"
              >
                <div className="flex items-center gap-3 text-[#174A32] font-semibold">
                  <span className="p-1 rounded-full bg-[#EEF5EB]">
                    <Check size={16} />
                  </span>
                  <span>
                    {copied
                      ? "Consultation dossier copied to clipboard!"
                      : "Your enquiry dossier is prepared."}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#66736A]">
                  Direct email destination is currently being linked. You can paste this dossier into WhatsApp or your email client.
                </p>
                {error && <p className="mt-2 text-xs text-amber-700">{error}</p>}

                <details className="mt-4 pt-3 border-t border-[#DCE8D8]">
                  <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-[#174A32]">
                    Review prepared dossier
                  </summary>
                  <pre className="mt-3 p-4 bg-[#EEF5EB] text-[11px] font-mono whitespace-pre-wrap rounded-sm text-[#18251D]">
                    {prepared}
                  </pre>
                </details>

                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(prepared);
                      setCopied(true);
                      setError("");
                    } catch {
                      setError("Clipboard permission denied. Please copy manually from the text above.");
                    }
                  }}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174A32] hover:underline"
                >
                  <Copy size={14} /> Copy again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
