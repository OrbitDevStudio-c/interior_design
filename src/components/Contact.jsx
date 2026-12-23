import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import ConsultationForm from "./ConsultationForm";
import { STUDIO, whatsappLink } from "../data/content";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(STUDIO.mapQuery)}&z=14&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO.mapQuery)}`;

export default function Contact() {
  const [mapOn, setMapOn] = useState(false);

  const channels = [
    { icon: Phone, label: "Telephone", value: STUDIO.phone, href: STUDIO.phoneHref },
    { icon: Mail, label: "Email", value: STUDIO.email, href: `mailto:${STUDIO.email}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with the studio", href: whatsappLink("Hi AURA Design Studio, I would like to schedule a consultation."), external: true },
  ];

  return (
    <section id="contact" className="section">
      <div className="shell">
        <Reveal as="p" className="eyebrow mb-8 text-gold-ink">Contact</Reveal>
        <Heading className="text-ink" lines={["Where dialogue", <em key="em">takes shape.</em>]} />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="border border-ink/12 bg-white p-6 sm:p-10 lg:col-span-7">
            <ConsultationForm />
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <address className="flex gap-4 border-b border-ink/15 pb-7 not-italic">
              <MapPin size={22} strokeWidth={1.25} className="mt-1 shrink-0 text-gold-ink" />
              <p className="text-lg font-light">
                {STUDIO.address[0]}
                <br />
                {STUDIO.address[1]}
              </p>
            </address>

            <ul>
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label} className="border-b border-ink/15">
                  <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className="group flex items-center gap-4 py-5">
                    <Icon size={22} strokeWidth={1.25} className="shrink-0 text-gold-ink" />
                    <span className="min-w-0">
                      <span className="block text-[0.65rem] tracking-[0.24em] uppercase">{label}</span>
                      <span className="block break-words text-ink">{value}</span>
                    </span>
                    <ArrowUpRight size={18} className="ml-auto shrink-0 transition-transform duration-500 ease-luxe group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="relative mt-8 h-72 overflow-hidden bg-ink text-ivory">
              {mapOn ? (
                <iframe
                  title={`Map of ${STUDIO.mapQuery}`}
                  src={MAP_EMBED}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[0.6]"
                />
              ) : (
                // Drawn street plan until the visitor asks for the live map (no third-party load up front)
                <button type="button" onClick={() => setMapOn(true)} className="group absolute inset-0 -outline-offset-4">
                  <svg aria-hidden="true" viewBox="0 0 400 290" preserveAspectRatio="xMidYMid slice" className="h-full w-full text-ivory/15" fill="none" stroke="currentColor">
                    <path d="M-10 70 410 40M-10 170 410 140M-10 245 410 270M60 -10 90 300M190 -10 170 300M300 -10 340 300M-10 290 230 -10" />
                    <path d="M0 0C50 60 20 130 70 190S60 270 95 290" className="text-gold/60" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 ease-luxe group-hover:-translate-y-2">
                      <MapPin size={20} />
                    </span>
                    <span className="bg-ink px-3 py-1 text-xs tracking-[0.24em] whitespace-nowrap uppercase">Load map · Bandra West</span>
                  </span>
                </button>
              )}
            </div>
            <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="link-line mt-4 inline-block text-xs tracking-[0.2em] uppercase">
              Get directions
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
