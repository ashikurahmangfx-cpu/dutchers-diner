"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { asset, fullMenuExtras } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 grid grid-cols-2 px-6 md:grid-cols-4 md:px-10"
    >
      <div className="border-x border-[#F4E9DA0B]" />
      <div className="border-r border-[#F4E9DA0B]" />
      <div className="hidden border-r border-[#F4E9DA0B] md:block" />
      <div className="hidden border-r border-[#F4E9DA0B] md:block" />
    </div>
  );
}

export function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 opacity-[0.05] mix-blend-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

type PillButtonProps = {
  children: React.ReactNode;
  variant?: "outline" | "solid";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
};

export function PillButton({
  children,
  variant = "outline",
  href,
  onClick,
  className = "",
  type = "button",
  target,
  rel,
}: PillButtonProps) {
  const isSolid = variant === "solid";
  const baseClass = `group relative inline-flex h-14 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full px-7 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
    isSolid
      ? "border border-transparent bg-[#F4E9DA] text-[#0A0705]"
      : "border border-[#F4E9DA47] bg-transparent text-[#F4E9DA] hover:border-[#E2AE78] hover:text-[#0A0705]"
  } ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[110%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#E2AE78] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[65%]"
      />
      <span
        aria-hidden="true"
        className={`relative z-10 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
          isSolid
            ? "bg-[#0A0705]"
            : "bg-[#E2AE78] group-hover:bg-[#0A0705]"
        }`}
      />
      <span className="relative z-10 whitespace-nowrap">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={baseClass} target={target} rel={rel}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
}

export function CircularStamp() {
  return (
    <div className="relative h-28 w-28 shrink-0 md:h-32 md:w-32">
      <motion.svg
        viewBox="0 0 140 140"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
      >
        <defs>
          <path
            id="stampCircle"
            d="M 70,70 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <text
          fill="#F4E9DA"
          fontSize="8.8"
          letterSpacing="2.4"
          className="font-sans uppercase"
        >
          <textPath href="#stampCircle">
            DUTCHER&apos;S DINER · EST. 2007 · FRESH GRILL ·
          </textPath>
        </text>
      </motion.svg>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E2AE78]"
      />
    </div>
  );
}

export function Nav({ onReserve }: { onReserve: () => void }) {
  const [clock, setClock] = useState<{ time: string; open: boolean } | null>(
    null
  );
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = now.getHours();
      const mm = now.getMinutes();
      const day = now.getDay(); // 0 = Sun
      const mins = hh * 60 + mm;
      const isOpen =
        day === 0 ? mins >= 7 * 60 && mins < 15 * 60 : mins >= 6 * 60 && mins < 21 * 60;
      setClock({
        time: `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`,
        open: isOpen,
      });
    };
    const onScroll = () => setScrolled(window.scrollY > 40);
    updateClock();
    onScroll();
    const id = window.setInterval(updateClock, 30000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const links = [
    { label: "Menu", href: "#menu" },
    { label: "Story", href: "#story" },
    { label: "Journal", href: "#journal" },
    { label: "Gallery", href: "#gallery" },
    { label: "Visit", href: "#visit" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex h-24 items-center justify-between px-6 transition-all duration-300 md:px-10 ${
        scrolled
          ? "border-b border-[#F4E9DA14] bg-[#0A0705]/75 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#0A0705]/75 via-[#0A0705]/25 to-transparent"
      }`}
    >
      <a
        href="#"
        className="font-serif text-[26px] italic leading-none tracking-[-0.02em] text-[#F4E9DA] md:text-[30px]"
      >
        Dutcher&apos;s<span className="text-[#E2AE78]">°</span>
      </a>

      <nav
        aria-label="Primary"
        className="hidden items-center gap-9 text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E] lg:flex"
      >
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="transition-colors duration-200 hover:text-[#F4E9DA]"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <div className="hidden items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E] sm:flex">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              clock === null || clock.open ? "bg-[#E2AE78]" : "bg-[#B04030]"
            }`}
          />
          <span>
            <span className="text-[#F4E9DA]">DINER</span> /{" "}
            {clock ? `${clock.time} ${clock.open ? "OPEN" : "CLOSED"}` : "--:--"}
          </span>
        </div>
        <PillButton
          variant="outline"
          onClick={onReserve}
          className="h-11 px-5 text-[11px] md:h-14 md:px-7 md:text-[12px]"
        >
          Book a table
        </PillButton>
      </div>
    </header>
  );
}

export function ReserveModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a booth"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0705]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-sm border border-[#F4E9DA24] bg-[#16110D] p-8 md:p-10"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-6 top-6 cursor-pointer text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E] transition-colors hover:text-[#E2AE78]"
            >
              Close ✕
            </button>

            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
              (RESERVE) TONIGHT AT DUTCHER&apos;S
            </p>
            <h3 className="mt-3 font-serif text-4xl leading-[0.95] tracking-[-0.03em] text-[#F4E9DA] md:text-5xl">
              Save your <em className="italic text-[#E2AE78]">booth.</em>
            </h3>

            {submitted ? (
              <div className="mt-8 border-t border-[#F4E9DA24] pt-6">
                <p className="font-serif text-2xl text-[#F4E9DA]">
                  We&apos;ll keep the coffee warm, {name || "friend"}.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#F4E9DA9E]">
                  Demo request noted for {guests} guest(s)
                  {date ? ` on ${date}` : ""} at {time}. In production this
                  connects directly to Dutcher&apos;s phone line or booking tool.
                </p>
                <div className="mt-8">
                  <PillButton variant="solid" onClick={handleClose}>
                    Done
                  </PillButton>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-8 flex flex-col gap-5"
              >
                <label className="flex flex-col gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E]">
                    Name
                  </span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="h-12 border-b border-[#F4E9DA24] bg-transparent text-[16px] text-[#F4E9DA] placeholder:text-[#F4E9DA]/30 focus:border-[#E2AE78] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-3 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E]">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="h-12 border-b border-[#F4E9DA24] bg-[#16110D] text-[15px] text-[#F4E9DA] focus:border-[#E2AE78] focus:outline-none"
                    >
                      {["1", "2", "3", "4", "6", "8+"].map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E]">
                      Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-12 border-b border-[#F4E9DA24] bg-transparent text-[14px] text-[#F4E9DA] focus:border-[#E2AE78] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E]">
                      Time
                    </span>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="h-12 border-b border-[#F4E9DA24] bg-[#16110D] text-[15px] text-[#F4E9DA] focus:border-[#E2AE78] focus:outline-none"
                    >
                      {["08:00", "12:00", "17:30", "19:00", "20:00"].map(
                        (t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        )
                      )}
                    </select>
                  </label>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <PillButton type="submit" variant="solid">
                    Request booth
                  </PillButton>
                  <span className="text-[13px] text-[#F4E9DA9E]">
                    Walk-ins &amp; riders always welcome
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FullMenuModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full diner menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0705]/90 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-[#F4E9DA24] bg-[#0A0705] p-8 md:p-12"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F4E9DA24] pb-6">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
                  (MENU) DUTCHER&apos;S DINER · EST. 2007
                </p>
                <h3 className="mt-2 font-serif text-4xl leading-none tracking-[-0.03em] text-[#F4E9DA] md:text-6xl">
                  Fresh off <em className="italic text-[#E2AE78]">the iron.</em>
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="cursor-pointer whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E] transition-colors hover:text-[#E2AE78]"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-10 grid gap-12 md:grid-cols-2">
              {fullMenuExtras.map((cat) => (
                <div key={cat.title}>
                  <h4 className="font-serif text-3xl text-[#F4E9DA]">
                    {cat.title}
                  </h4>
                  <p className="mt-1 text-[13px] text-[#F4E9DA9E]">
                    {cat.subtitle}
                  </p>
                  <ul className="mt-6 divide-y divide-[#F4E9DA24] border-t border-[#F4E9DA24]">
                    {cat.items.map((item) => (
                      <li key={item.name} className="py-4">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-serif text-xl text-[#F4E9DA]">
                            {item.name}
                          </span>
                          <span className="shrink-0 text-[14px] font-medium text-[#E2AE78]">
                            {item.price}
                          </span>
                        </div>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#F4E9DA9E]">
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4E9DA24] pt-6 text-[13px] text-[#F4E9DA9E]">
              <span>
                Sample menu preview — prices and items are editable in{" "}
                <a href={asset("/studio")} className="text-[#E2AE78] underline underline-offset-4">
                  Sanity Studio ↗
                </a>
                .
              </span>
              <PillButton variant="outline" onClick={onClose}>
                Back to site
              </PillButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
