"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { asset, journalStories, type Dish } from "@/lib/content";
import { CircularStamp, PillButton } from "./ImpastoUI";

const EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/*  Section 1: Hero (Pinned 220vh with 3D perspective stage)                  */
/* -------------------------------------------------------------------------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const imgRotateX = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section
      ref={ref}
      className="relative h-[180vh] bg-[#0A0705] md:h-[210vh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden bg-[#0A0705]">
        {/* Warm radial glow behind hero food */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 60% at 68% 55%, rgba(226,174,120,0.22) 0%, transparent 72%)",
          }}
        />

        {/* 3D Perspective focal burger stage */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-end md:pr-[2vw]"
          style={{ perspective: "1400px" }}
        >
          <motion.div
            style={{ y: imgY, scale: imgScale, rotateX: imgRotateX }}
            className="relative h-[68vh] w-[96vw] md:h-[82vh] md:w-[68vw]"
          >
            <div
              className="relative h-full w-full"
              style={{
                maskImage:
                  "radial-gradient(ellipse 62% 62% at 54% 50%, black 48%, transparent 94%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 62% 62% at 54% 50%, black 48%, transparent 94%)",
              }}
            >
              <Image
                src={asset("/images/hero.jpg")}
                alt="Towering double smash cheeseburger and fries"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 70vw"
                className="object-cover object-center"
              />
            </div>
            {/* Soft left + bottom fade so hero headline reads cleanly */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0A0705] via-[#0A0705]/30 to-transparent md:via-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0705] via-transparent to-[#0A0705]/40"
            />
          </motion.div>
        </div>

        {/* Left Editorial Note */}
        <motion.div
          style={{ y: textY }}
          className="relative z-10 px-6 pt-28 md:px-10 md:pt-32"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="max-w-[290px]"
          >
            <div className="mb-4 h-px w-10 bg-[#E2AE78]" />
            <p className="text-[15px] leading-[1.6] tracking-[-0.01em] text-[#F4E9DA9E]">
              Hand-smashed beef. Cast-iron heat. One griddle that hasn&apos;t
              gone cold since 2007.
            </p>
          </motion.div>
        </motion.div>

        {/* Main Hero Eyebrow + Stacked 3-Line Bodoni Moda H1 */}
        <motion.div
          style={{ y: textY }}
          className="relative z-10 mt-auto px-6 pb-8 md:px-10 md:pb-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78] md:text-[12px]"
          >
            (01) AMERICAN DINER — EST. 2007
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="font-serif text-[clamp(60px,11.2vw,148px)] font-normal leading-[0.88] tracking-[-0.035em] text-[#F4E9DA]"
          >
            <span className="block">Burgers</span>
            <span className="block">Beyond</span>
            <em className="block italic text-[#E2AE78]">Ordinary.</em>
          </motion.h1>

          {/* Bottom Meta Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4E9DA24]/0 pt-2 text-[11px] font-medium uppercase tracking-[0.18em] md:mt-12 md:text-[12px]">
            <div className="flex items-center gap-3 text-[#F4E9DA]">
              <span className="h-px w-8 bg-[#E2AE78]" />
              <span>Scroll to taste</span>
            </div>
            <span className="hidden text-[#F4E9DA9E] md:inline">
              Avon Park, FL — 6 AM to 3 PM
            </span>
            <span className="text-[#F4E9DA9E]">
              Dutcher&apos;s Diner · Bikers Welcome
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 2: Manifesto (Scroll-scrubbed word-by-word reveal)                */
/* -------------------------------------------------------------------------- */
const manifestoWords: { text: string; accent?: boolean }[] = [
  { text: "We" },
  { text: "believe" },
  { text: "a" },
  { text: "diner" },
  { text: "plate" },
  { text: "should" },
  { text: "hit" },
  { text: "the" },
  { text: "counter" },
  { text: "sizzling", accent: true },
  { text: "hot,", accent: true },
  { text: "at" },
  { text: "a" },
  { text: "booth" },
  { text: "crowded" },
  { text: "with" },
  { text: "riders", accent: true },
  { text: "and", accent: true },
  { text: "neighbors,", accent: true },
  { text: "in" },
  { text: "a" },
  { text: "room" },
  { text: "that" },
  { text: "smells" },
  { text: "of" },
  { text: "fresh" },
  { text: "coffee" },
  { text: "and" },
  { text: "cast-iron" },
  { text: "sear." },
  { text: "Everything", accent: true },
  { text: "else", accent: true },
  { text: "is", accent: true },
  { text: "just", accent: true },
  { text: "fast", accent: true },
  { text: "food.", accent: true },
];

function ScrubWord({
  word,
  accent,
  progress,
  range,
}: {
  word: string;
  accent?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${
        accent ? "italic text-[#E2AE78]" : "text-[#F4E9DA]"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section
      id="story"
      className="relative bg-[#0A0705] px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-14 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] md:mb-16 md:text-[12px]">
          <span className="text-[#E2AE78]">(02) MANIFESTO</span>
          <span className="text-[#F4E9DA9E]">READ SLOWLY</span>
        </div>

        <div ref={ref}>
          <p className="font-serif text-[clamp(30px,4.8vw,64px)] font-normal leading-[1.14] tracking-[-0.02em]">
            {manifestoWords.map((w, i) => {
              const start = (i / manifestoWords.length) * 0.85;
              const end = Math.min(start + 0.18, 1);
              return (
                <ScrubWord
                  key={`${w.text}-${i}`}
                  word={w.text}
                  accent={w.accent}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        </div>

        <div className="mt-16 flex items-end justify-between gap-8 md:mt-20">
          <div>
            <p className="font-serif text-[22px] italic leading-[1.2] tracking-[-0.01em] text-[#F4E9DA] md:text-[26px]">
              Dutcher&apos;s Kitchen
            </p>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E] md:text-[12px]">
              FAMILY-RUN DINER · EST. 2007
            </p>
          </div>
          <CircularStamp />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 3: The Method (4 Sticky Stacking Arch Panels)                     */
/* -------------------------------------------------------------------------- */
const methodSteps = [
  {
    num: "01",
    meta: "FRESH BEEF · NEVER FROZEN",
    title: "Hand-pressed, never frozen.",
    description:
      "Every morning starts with fresh chuck ground for rich marbling and loosely balled by hand — never compacted, never frozen, always ready for the iron.",
    image: asset("/images/burger.jpg"),
    alt: "Double smash burger with lacy seared edges",
    bg: "bg-[#0A0705]",
  },
  {
    num: "02",
    meta: "425°F · SEASONED CAST IRON",
    title: "Seared on black steel.",
    description:
      "Our flat-top has been seasoned since 2007. A firm press creates those crisp caramelized edges that lock in flavor in under two minutes.",
    image: asset("/images/griddle.jpg"),
    alt: "Sizzling double smash burger searing on a seasoned cast-iron griddle",
    bg: "bg-[#16110D]",
  },
  {
    num: "03",
    meta: "SUNRISE TO CLOSE · ALL DAY",
    title: "Breakfast built to last.",
    description:
      "Thick-cut bacon, farm eggs with golden edges, crisp shredded hash browns, and tall buttermilk stacks poured with warm syrup any hour of the day.",
    image: asset("/images/breakfast.jpg"),
    alt: "Classic diner breakfast plate with eggs, bacon, hash browns and pancakes",
    bg: "bg-[#0A0705]",
  },
  {
    num: "04",
    meta: "SMOKE & GLAZE · COUNTER TO BOOTH",
    title: "Straight to your booth.",
    description:
      "From sticky smoked BBQ wings to cold fountain shakes, every plate leaves the pass piping hot for riders, road-trippers, and the neighborhood crew.",
    image: asset("/images/wings.jpg"),
    alt: "Glossy BBQ chicken wings with herb ranch",
    bg: "bg-[#16110D]",
  },
];

function MethodCard({
  step,
  index,
}: {
  step: (typeof methodSteps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={ref}
      style={{ zIndex: index + 1 }}
      className={`sticky top-0 flex h-[100svh] min-h-[600px] flex-col gap-6 border-t border-[#F4E9DA24] px-6 pb-8 pt-24 md:flex-row md:gap-14 md:px-10 md:pb-12 md:pt-28 ${step.bg}`}
    >
      {/* Left column */}
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.18em] md:text-[12px]">
          <span className="text-[#F4E9DA9E]">
            {step.num} / 0{methodSteps.length}
          </span>
          <span className="text-right text-[#E2AE78]">{step.meta}</span>
        </div>

        <div className="mt-6 md:mt-0">
          <div className="text-stroke-gold font-serif text-[clamp(76px,11.5vw,160px)] font-normal leading-[0.86] tracking-[-0.04em]">
            {step.num}
          </div>
          <h3 className="mt-2 font-serif text-[clamp(34px,5.2vw,74px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
            {step.title}
          </h3>
          <p className="mt-4 max-w-[500px] text-[15px] font-light leading-[1.55] tracking-[-0.01em] text-[#F4E9DA9E] md:text-[18px]">
            {step.description}
          </p>
        </div>
      </div>

      {/* Right column: arch-top parallax frame */}
      <div className="relative h-[34vh] w-full shrink-0 overflow-hidden rounded-t-[999px] bg-[#16110D] md:h-full md:w-[42%]">
        <motion.div
          style={{ y: imgY }}
          className="relative h-[116%] w-full -top-[8%]"
        >
          <Image
            src={step.image}
            alt={step.alt}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}

export function TheMethod() {
  return (
    <section className="relative bg-[#0A0705]">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-6 pb-16 pt-20 md:flex-row md:items-end md:px-10">
        <div>
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78] md:text-[12px]">
            (03) THE METHOD
          </p>
          <h2 className="font-serif text-[clamp(44px,7.2vw,96px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
            Four steps,
            <br />
            <em className="italic text-[#E2AE78]">no shortcuts.</em>
          </h2>
        </div>
        <p className="max-w-[320px] text-[15px] leading-[1.6] text-[#F4E9DA9E] md:text-[16px]">
          The same honest diner habits since 2007. Scroll down and each step
          slides right over the last.
        </p>
      </div>

      <div>
        {methodSteps.map((step, i) => (
          <MethodCard key={step.num} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 4: Signatures (Horizontal Pinned Scroll)                          */
/* -------------------------------------------------------------------------- */
export function Signatures({
  dishes,
  onOpenMenu,
}: {
  dishes: Dish[];
  onOpenMenu: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const shift = Math.max(
        0,
        trackRef.current.scrollWidth - window.innerWidth + 40
      );
      setMaxShift(shift);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [dishes.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative border-t border-[#F4E9DA24] bg-[#0A0705] md:h-[300vh]"
    >
      {/* Desktop pinned horizontal showcase */}
      <div className="hidden h-[100svh] flex-col justify-center overflow-hidden pb-12 pt-24 md:sticky md:top-0 md:flex">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex h-[calc(100svh-9.5rem)] min-h-[520px] w-max items-stretch px-10"
        >
          {/* Intro Panel */}
          <div className="flex w-[430px] shrink-0 flex-col justify-between pr-12">
            <div>
              <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
                (04) SIGNATURES
              </p>
              <h2 className="font-serif text-[clamp(48px,5.2vw,76px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
                Five plates we&apos;d{" "}
                <em className="italic text-[#E2AE78]">defend</em> in court.
              </h2>
              <p className="mt-6 max-w-[340px] text-[16px] leading-[1.6] text-[#F4E9DA9E]">
                Menu highlights managed directly in Sanity Studio. Scroll
                sideways through the classics from our flat-top grill.
              </p>
            </div>
            <div>
              <PillButton variant="outline" onClick={onOpenMenu}>
                See the full menu
              </PillButton>
            </div>
          </div>

          {/* Dish Cards */}
          {dishes.map((d, i) => (
            <article
              key={d.name}
              className="group flex w-[410px] shrink-0 flex-col justify-between border-l border-[#F4E9DA24] px-8 py-2"
            >
              <div className="flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.18em]">
                <span className="text-[#E2AE78]">
                  N° {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[#F4E9DA]">{d.price}</span>
              </div>

              <div className="relative mx-auto h-[290px] w-[290px] overflow-hidden rounded-full border border-[#F4E9DA18] bg-[#16110D]">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="290px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>

              <div>
                <h3 className="font-serif text-[38px] font-normal leading-[1.05] tracking-[-0.02em] text-[#F4E9DA]">
                  {d.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] text-[#F4E9DA9E]">
                  {d.description}
                </p>
              </div>
            </article>
          ))}

          {/* Outro Panel */}
          <div className="flex w-[440px] shrink-0 flex-col justify-center gap-8 border-l border-[#F4E9DA24] px-12">
            <h3 className="font-serif text-[clamp(44px,4.8vw,70px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
              More waiting
              <br />
              <em className="italic text-[#E2AE78]">on the grill.</em>
            </h3>
            <p className="max-w-[300px] text-[15px] leading-[1.6] text-[#F4E9DA9E]">
              Country fried steak, melts, buttermilk stacks, malt shakes, and
              warm lattice pie.
            </p>
            <div>
              <PillButton variant="solid" onClick={onOpenMenu}>
                Open the menu
              </PillButton>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile clean swipeable showcase */}
      <div className="px-6 py-24 md:hidden">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
          (04) SIGNATURES
        </p>
        <h2 className="font-serif text-[44px] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
          Five plates we&apos;d <em className="italic text-[#E2AE78]">defend</em>{" "}
          in court.
        </h2>
        <div className="mt-6">
          <PillButton variant="outline" onClick={onOpenMenu}>
            See the full menu
          </PillButton>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {dishes.map((d, i) => (
            <article
              key={d.name}
              className="flex w-[80vw] max-w-[320px] shrink-0 snap-start flex-col gap-6 border-l border-[#F4E9DA24] pl-5"
            >
              <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em]">
                <span className="text-[#E2AE78]">
                  N° {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[#F4E9DA]">{d.price}</span>
              </div>
              <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full border border-[#F4E9DA18] bg-[#16110D]">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif text-3xl text-[#F4E9DA]">{d.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#F4E9DA9E]">
                  {d.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 5: Room Portal (Arch Reveal)                                      */
/* -------------------------------------------------------------------------- */
export function RoomPortal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.78],
    [
      "inset(14% 30% 8% 30% round 260px 260px 0px 0px)",
      "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
    ]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.28, 1]);
  const leftX = useTransform(scrollYProgress, [0, 0.8], ["0%", "-14%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.8], ["0%", "14%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0.35, 0.8], [0, 1]);

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative h-[220vh] bg-[#0A0705]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-[#0A0705]">
        {/* Expanding arch photo portal */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 overflow-hidden bg-[#16110D]"
        >
          <motion.div style={{ scale }} className="relative h-full w-full">
            <Image
              src={asset("/images/interior.jpg")}
              alt="Dutcher's Diner interior at dusk with red vinyl booths and cruiser motorcycle outside"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,7,5,0.45) 0%, transparent 42%, rgba(10,7,5,0.88) 100%)",
            }}
          />
        </motion.div>

        {/* Center split headline */}
        <div className="pointer-events-none relative z-10 flex flex-col items-center justify-center gap-2 px-6 text-center md:flex-row md:gap-8">
          <motion.span
            style={{ x: leftX }}
            className="font-serif text-[clamp(44px,7.2vw,96px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]"
          >
            More than
          </motion.span>
          <motion.span
            style={{ x: rightX }}
            className="font-serif text-[clamp(44px,7.2vw,96px)] font-normal italic leading-[0.95] tracking-[-0.03em] text-[#E2AE78]"
          >
            just a diner.
          </motion.span>
        </div>

        {/* Bottom overlay bar */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-x-6 bottom-10 z-10 flex flex-col justify-between gap-6 md:inset-x-10 md:flex-row md:items-end"
        >
          <div className="max-w-[580px]">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78] md:text-[12px]">
              (05) THE ROOM
            </p>
            <p className="font-serif text-[22px] leading-[1.2] tracking-[-0.01em] text-[#F4E9DA] md:text-[26px]">
              Red vinyl booths, chrome stools and a warm window glow waiting for
              the next ride home.
            </p>
          </div>
          <PillButton variant="outline" href="#visit">
            Step inside
          </PillButton>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 6: In Numbers (Arch + Rotating Gold Ring + 2x2 Counters)          */
/* -------------------------------------------------------------------------- */
function StatCounter({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || prefersReduced) return;
    const ctrl = animate(0, target, {
      duration: 1.5,
      ease: EASE,
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => ctrl.stop();
  }, [inView, target, prefersReduced]);

  const displayVal = prefersReduced && inView ? target : val;

  return (
    <div ref={ref} className="border-t border-[#F4E9DA24] pt-6">
      <div className="font-serif text-[clamp(56px,6.2vw,92px)] font-normal leading-none tracking-[-0.03em] text-[#F4E9DA]">
        {displayVal}
        <span className="italic text-[#E2AE78]">{suffix}</span>
      </div>
      <p className="mt-3 text-[15px] leading-[1.5] text-[#F4E9DA9E] md:text-[16px]">
        {label}
      </p>
    </div>
  );
}

export function InNumbers() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-24, 48]);

  return (
    <section
      ref={ref}
      className="relative bg-[#0A0705] px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 md:grid-cols-2 md:gap-24">
        {/* Left: Dotted gold ring behind arch-top shake photograph */}
        <div className="flex flex-col items-center">
          <div className="relative flex h-[480px] w-[320px] items-center justify-center sm:h-[580px] sm:w-[440px]">
            <motion.svg
              style={{ rotate: ringRotate }}
              viewBox="0 0 540 540"
              aria-hidden="true"
              className="pointer-events-none absolute h-[380px] w-[380px] sm:h-[500px] sm:w-[500px]"
            >
              <circle
                cx="270"
                cy="270"
                r="256"
                fill="none"
                stroke="#E2AE78"
                strokeWidth="1"
                strokeDasharray="2 10"
                opacity="0.55"
              />
            </motion.svg>
            <div className="relative z-10 h-[430px] w-[280px] overflow-hidden rounded-t-[180px] bg-[#16110D] sm:h-[520px] sm:w-[340px]">
              <Image
                src={asset("/images/shake.jpg")}
                alt="Hand-spun cherry milkshake in a fluted vintage fountain glass"
                fill
                sizes="(max-width: 640px) 280px, 340px"
                className="object-cover"
              />
            </div>
          </div>
          <p className="mt-6 max-w-sm text-center text-[13px] leading-[1.5] text-[#F4E9DA9E] md:text-[14px]">
            Fig. 01 — Hand-spun cherry shake &amp; vintage fountain glass,
            served since 2007
          </p>
        </div>

        {/* Right: Heading + 2x2 Stat Grid */}
        <div className="flex flex-col gap-12 md:gap-14">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78] md:text-[12px]">
              (06) IN NUMBERS
            </p>
            <h2 className="font-serif text-[clamp(44px,6.8vw,92px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
              Numbers that <em className="italic text-[#E2AE78]">taste</em>{" "}
              like home.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:gap-x-10">
            <StatCounter
              target={19}
              suffix=" yrs"
              label="Of a griddle that never went cold"
            />
            <StatCounter
              target={425}
              suffix="°"
              label="Degrees across the seasoned cast iron"
            />
            <StatCounter
              target={100}
              suffix="%"
              label="Fresh hand-pressed beef, never frozen"
            />
            <StatCounter
              target={7}
              suffix=" days"
              label="Breakfast, burgers and coffee all week"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 7: From the Journal (3-column grid)                               */
/* -------------------------------------------------------------------------- */
export function Journal() {
  return (
    <section
      id="journal"
      className="relative border-t border-[#F4E9DA24] bg-[#0A0705] px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78] md:text-[12px]">
              (07) FROM THE JOURNAL
            </p>
            <h2 className="font-serif text-[clamp(44px,7vw,96px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
              What&apos;s cooking{" "}
              <em className="italic text-[#E2AE78]">lately.</em>
            </h2>
          </div>
          <a
            href="https://www.facebook.com/DutchersDiner"
            target="_blank"
            rel="noreferrer"
            className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA] underline decoration-[#E2AE78] underline-offset-[6px] transition-colors hover:text-[#E2AE78]"
          >
            All stories →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {journalStories.map((story) => (
            <a
              key={story.title}
              href={story.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-4"
            >
              <div className="relative h-[280px] w-full overflow-hidden rounded-[2px] bg-[#16110D]">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4E9DA9E]">
                {story.date}
              </span>
              <h3 className="font-serif text-[26px] font-normal leading-[1.2] tracking-[-0.01em] text-[#F4E9DA] transition-colors duration-200 group-hover:text-[#E2AE78]">
                {story.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 8: Reserve Finale (Glow + Outlined Marquee + Vignetted Dish)      */
/* -------------------------------------------------------------------------- */
export function ReserveFinale({ onReserve }: { onReserve: () => void }) {
  const tickerText = "Dine · Ride · Gather · Savor · ";
  return (
    <section className="relative overflow-hidden bg-[#0A0705] pb-40 pt-32 md:pb-52 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 48%, rgba(226,174,120,0.18) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E2AE78] md:text-[12px]">
          (08) TODAY AT DUTCHER&apos;S
        </p>
        <h2 className="font-serif text-[clamp(56px,11vw,148px)] font-normal leading-[0.9] tracking-[-0.035em] text-[#F4E9DA]">
          Your booth
          <br />
          <em className="italic text-[#E2AE78]">is waiting.</em>
        </h2>
        <div className="mt-10">
          <PillButton variant="solid" onClick={onReserve}>
            Reserve a booth
          </PillButton>
        </div>
        <p className="mt-5 text-[14px] text-[#F4E9DA9E]">
          Walk-ins &amp; riders welcome daily, 6 AM – 3 PM
        </p>
      </div>

      {/* Outlined italic Bodoni Moda ticker behind vignetted burger */}
      <div className="relative mt-20 flex items-center justify-center md:mt-24">
        <div className="w-full overflow-hidden">
          <div className="animate-marquee-slow flex w-max whitespace-nowrap font-serif text-[clamp(76px,11vw,148px)] italic leading-none tracking-[-0.03em] text-stroke-marquee">
            <span>{tickerText.repeat(4)}</span>
            <span aria-hidden="true">{tickerText.repeat(4)}</span>
          </div>
        </div>

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-[#F4E9DA24] bg-[#16110D] shadow-[0_30px_80px_rgba(0,0,0,0.85)] md:h-[300px] md:w-[300px]">
          <Image
            src={asset("/images/burger.jpg")}
            alt="Signature Dutcher's smash burger"
            fill
            sizes="300px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section 9: Footer (#16110D surface, giant italic wordmark)                */
/* -------------------------------------------------------------------------- */
export function Footer({ onReserve }: { onReserve: () => void }) {
  const linkClass =
    "w-fit underline decoration-[#E2AE78] underline-offset-[5px] transition-colors hover:text-[#E2AE78]";

  return (
    <footer
      id="visit"
      className="relative border-t border-[#F4E9DA24] bg-[#16110D] px-6 pb-14 pt-28 md:px-10 md:pb-20 md:pt-40"
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-20 md:gap-28">
        {/* Row 1: CTA Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="font-serif text-[clamp(48px,7.2vw,96px)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F4E9DA]">
            Come hungry.
            <br />
            Leave <em className="italic text-[#E2AE78]">warm.</em>
          </h2>
          <div>
            <PillButton variant="solid" onClick={onReserve}>
              Reserve a booth
            </PillButton>
          </div>
        </div>

        {/* Row 2: 4-Column Info Grid */}
        <div className="grid grid-cols-1 gap-10 border-t border-[#F4E9DA24] pt-10 text-[15px] leading-[1.6] sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
              Visit
            </h3>
            <p className="text-[#F4E9DA]">1012 W Main St</p>
            <p className="text-[#F4E9DA9E]">Avon Park, FL 33825</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1012+W+Main+St+Avon+Park+FL+33825"
              target="_blank"
              rel="noreferrer"
              className={`mt-1 text-[#F4E9DA] ${linkClass}`}
            >
              Get directions ↗
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
              Hours
            </h3>
            <p className="text-[#F4E9DA]">Mon – Sun 06:00 – 15:00</p>
            <p className="text-[#F4E9DA]">Breakfast served all day</p>
            <p className="text-[#F4E9DA9E]">Open 7 days a week</p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
              Contact
            </h3>
            <a href="tel:+18634538824" className={`text-[#F4E9DA] ${linkClass}`}>
              (863) 453-8824
            </a>
            <a
              href="https://www.facebook.com/DutchersDiner"
              target="_blank"
              rel="noreferrer"
              className={`text-[#F4E9DA] ${linkClass}`}
            >
              Message on Facebook
            </a>
            <span className="text-[#F4E9DA9E]">
              Group rides &amp; private tables
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E2AE78]">
              Follow
            </h3>
            <a
              href="https://www.facebook.com/DutchersDiner"
              target="_blank"
              rel="noreferrer"
              className={`text-[#F4E9DA] ${linkClass}`}
            >
              Facebook ↗
            </a>
            <a href={asset("/studio")} className={`text-[#F4E9DA] ${linkClass}`}>
              Menu Studio ↗
            </a>
            <div className="mt-3 relative h-20 w-20 overflow-hidden rounded-sm border border-[#F4E9DA24] bg-[#F4E9DA]">
              <Image
                src={asset("/images/logo.jpg")}
                alt="Dutcher's Diner logo"
                fill
                sizes="80px"
                className="object-contain p-1 mix-blend-multiply"
              />
            </div>
          </div>
        </div>

        {/* Row 3: Giant Centered Italic Wordmark */}
        <div className="select-none overflow-hidden text-center">
          <div className="font-serif text-[clamp(72px,18vw,260px)] font-normal italic leading-[0.95] tracking-[-0.04em] text-[#F4E9DA]">
            Dutcher&apos;s
          </div>
        </div>

        {/* Row 4: Legal & Sitemap Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F4E9DA24] pt-8 text-[14px] text-[#F4E9DA9E] md:flex-row">
          <p>© 2026 Dutcher&apos;s Diner</p>
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] font-medium uppercase tracking-[0.18em]"
          >
            <a href="#menu" className="transition-colors hover:text-[#F4E9DA]">
              Menu
            </a>
            <a href="#story" className="transition-colors hover:text-[#F4E9DA]">
              Story
            </a>
            <a
              href="#journal"
              className="transition-colors hover:text-[#F4E9DA]"
            >
              Journal
            </a>
            <a
              href="#gallery"
              className="transition-colors hover:text-[#F4E9DA]"
            >
              Gallery
            </a>
            <a href="#visit" className="transition-colors hover:text-[#F4E9DA]">
              Visit
            </a>
          </nav>
          <p>Seared at 425° since 2007</p>
        </div>
      </div>
    </footer>
  );
}
