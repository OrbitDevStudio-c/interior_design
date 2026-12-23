import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, ArrowUpRight, CalendarDays, Check, Loader2, Mail, MessageCircle } from "lucide-react";
import { BUDGETS, CONFIG, MEETING_TYPES, PROJECT_TYPES, TIME_SLOTS, mailLink, whatsappLink } from "../data/content";
import { EASE, fadeUp, stagger } from "../lib/motion";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  projectType: "Apartment",
  budget: BUDGETS[2],
  message: "",
  meeting: MEETING_TYPES[0],
  date: "",
  slot: TIME_SLOTS[0],
};

const isoDay = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const prettyDate = (iso) =>
  new Date(`${iso}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const validate = ({ name, phone, email, date }) => {
  if (!name.trim()) return { field: "name", message: "Please provide your name." };
  if (phone.replace(/\D/g, "").length < 10) return { field: "phone", message: "Please provide a valid phone number." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return { field: "email", message: "Please provide a valid email address." };
  if (date && date < isoDay(1)) return { field: "date", message: "Please choose a date from tomorrow onwards." };
  return null;
};

const label = "text-[0.68rem] font-medium tracking-[0.22em] uppercase";

// status: form → sending → delivered (emailed via Web3Forms) | handoff (visitor sends it on WhatsApp / email)
export default function ConsultationForm({ initial }) {
  const id = useId();
  const [data, setData] = useState(() => ({ ...EMPTY, ...initial }));
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("form");
  const [deliveryFailed, setDeliveryFailed] = useState(false);
  const resultRef = useRef(null);
  const botRef = useRef(null);

  useEffect(() => {
    if (status === "delivered" || status === "handoff") resultRef.current?.focus({ preventScroll: true });
  }, [status]);

  const set = (key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    if (error?.field === key) setError(null);
  };

  const when = data.date ? `${prettyDate(data.date)}, ${data.slot}` : "To be arranged";
  const brief = [
    "Hello AURA Design Studio, I would like a consultation.",
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `Property: ${data.projectType}`,
    `Budget: ${data.budget}`,
    `Meeting: ${data.meeting}`,
    `Preferred time: ${when}`,
    data.message.trim() && `Details: ${data.message.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const deliver = async () => {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: CONFIG.web3formsKey,
        subject: `Consultation request: ${data.name.trim()} (${data.projectType})`,
        from_name: "AURA website",
        replyto: data.email.trim(),
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        "Property type": data.projectType,
        Budget: data.budget,
        Meeting: data.meeting,
        "Preferred time": when,
        message: data.message.trim() || "(none)",
        botcheck: botRef.current?.checked ?? false,
      }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) throw new Error(result.message || "Delivery failed");
  };

  const submit = async (e) => {
    e.preventDefault();
    const problem = validate(data);
    setError(problem);
    if (problem) return e.currentTarget.elements[problem.field]?.focus();
    if (botRef.current?.checked) return setStatus("delivered");
    if (!CONFIG.web3formsKey) return setStatus("handoff");

    setStatus("sending");
    try {
      await deliver();
      setStatus("delivered");
    } catch {
      setDeliveryFailed(true);
      setStatus("handoff");
    }
  };

  const reset = () => {
    setData({ ...EMPTY, ...initial });
    setDeliveryFailed(false);
    setStatus("form");
  };

  const input = (name, text, props) => (
    <div>
      <label htmlFor={`${id}-${name}`} className={label}>{text}</label>
      <input
        id={`${id}-${name}`}
        name={name}
        value={data[name]}
        onChange={(e) => set(name, e.target.value)}
        aria-invalid={error?.field === name}
        aria-describedby={error?.field === name ? `${id}-error` : undefined}
        className="field"
        {...props}
      />
    </div>
  );

  const pills = (name, options, legend) => (
    <fieldset>
      <legend className={`${label} mb-3`}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input type="radio" name={`${id}-${name}`} checked={data[name] === option} onChange={() => set(name, option)} className="peer sr-only" />
            <span className="block border border-ink/20 px-4 py-2.5 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold hover:border-gold">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const done = status === "delivered" || status === "handoff";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {done ? (
        <motion.div key="done" ref={resultRef} tabIndex={-1} role="status" variants={stagger(0.1, 0.1)} initial="hidden" animate="show" className="py-10 text-center outline-none">
          <motion.span variants={fadeUp} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold text-ink">
            <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.4, duration: 0.6, ease: EASE }}>
              <Check size={34} strokeWidth={1.5} />
            </motion.span>
          </motion.span>

          {status === "delivered" ? (
            <>
              <motion.h3 variants={fadeUp} className="mt-8 text-3xl font-light text-ink">Request received</motion.h3>
              <motion.p variants={fadeUp} className="mx-auto mt-3 max-w-md text-lg font-light">
                Thank you, {data.name.trim()}. We will confirm your {data.meeting.toLowerCase()}
                {data.date ? ` for ${prettyDate(data.date)}` : ""} within 24 hours.
              </motion.p>
              <motion.p variants={fadeUp} className="mt-6 text-sm">
                Need us sooner?{" "}
                <a className="link-line text-ink" href={whatsappLink(brief)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
              </motion.p>
            </>
          ) : (
            <>
              <motion.h3 variants={fadeUp} className="mt-8 text-3xl font-light text-ink">Your brief is ready</motion.h3>
              <motion.p variants={fadeUp} className="mx-auto mt-3 max-w-md text-lg font-light">
                {deliveryFailed
                  ? "We couldn't send it automatically just now. Please send it with one tap below."
                  : `Thank you, ${data.name.trim()}. One last step: send it to the studio and we will reply within 24 hours.`}
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a className="btn btn-gold" href={whatsappLink(brief)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} /> Send on WhatsApp
                </a>
                <a className="btn btn-line text-ink" href={mailLink(`Consultation request from ${data.name.trim()}`, brief)}>
                  <Mail size={15} /> Send by email
                </a>
              </motion.div>
            </>
          )}

          <motion.button variants={fadeUp} type="button" onClick={reset} className="link-line mt-8 text-xs tracking-[0.2em] uppercase">
            Start another brief
          </motion.button>
        </motion.div>
      ) : (
        <motion.form key="form" noValidate onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} className="space-y-9">
          <AnimatePresence initial={false}>
            {error && (
              <motion.p id={`${id}-error`} role="alert" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <span className="flex items-center gap-3 border-l-2 border-[#b42318] bg-[#b42318]/5 px-4 py-3 text-[#b42318]">
                  <AlertCircle size={16} className="shrink-0" /> {error.message}
                </span>
              </motion.p>
            )}
          </AnimatePresence>

          {/* Honeypot: invisible to people, ticked by bots */}
          <input ref={botRef} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />

          <div className="grid gap-7 sm:grid-cols-2">
            {input("name", "Full name *", { autoComplete: "name", placeholder: "Ananya Sharma", required: true })}
            {input("phone", "Phone number *", { type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210", required: true })}
            {input("email", "Email address *", { type: "email", autoComplete: "email", placeholder: "ananya@example.com", required: true })}
            <div>
              <label htmlFor={`${id}-type`} className={label}>Property type</label>
              <select id={`${id}-type`} value={data.projectType} onChange={(e) => set("projectType", e.target.value)} className="field">
                {PROJECT_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {pills("budget", BUDGETS, "Estimated investment")}

          <div>
            <label htmlFor={`${id}-message`} className={label}>Project details</label>
            <textarea id={`${id}-message`} rows={3} value={data.message} onChange={(e) => set("message", e.target.value)} placeholder="Location, carpet area, timeline…" className="field resize-y" />
          </div>

          <div className="space-y-7 border-t border-ink/12 pt-8">
            <p className="flex items-center gap-3 font-heading text-xl font-light text-ink">
              <CalendarDays size={20} strokeWidth={1.25} className="text-gold-ink" /> Book your free consultation
            </p>
            {pills("meeting", MEETING_TYPES, "Meeting type")}
            <div className="grid gap-7 sm:grid-cols-2">
              {input("date", "Preferred date", { type: "date", min: isoDay(1), max: isoDay(90) })}
              <div>
                <label htmlFor={`${id}-slot`} className={label}>Preferred time</label>
                <select id={`${id}-slot`} value={data.slot} onChange={(e) => set("slot", e.target.value)} className="field">
                  {TIME_SLOTS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            {CONFIG.bookingUrl && (
              <a href={CONFIG.bookingUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-1 text-sm text-ink">
                Prefer to pick a confirmed slot yourself? Open our calendar <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <button type="submit" disabled={status === "sending"} className="btn btn-dark w-full disabled:cursor-wait disabled:opacity-70">
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending
              </>
            ) : (
              <>
                Request consultation <ArrowRight size={15} />
              </>
            )}
          </button>
          <p className="text-center text-xs text-body/60">We reply within 24 hours. Your details are only used to arrange your consultation.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
