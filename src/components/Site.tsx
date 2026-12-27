"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Dish } from "@/lib/content";
import {
  FilmGrain,
  FullMenuModal,
  GridOverlay,
  Nav,
  ReserveModal,
} from "./ImpastoUI";
import {
  Footer,
  Hero,
  InNumbers,
  Journal,
  Manifesto,
  ReserveFinale,
  RoomPortal,
  Signatures,
  TheMethod,
} from "./ImpastoSections";

export default function Site({ dishes }: { dishes: Dish[] }) {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <GridOverlay />
      <FilmGrain />
      <Nav onReserve={() => setReserveOpen(true)} />
      <main className="relative bg-[#0A0705] text-[#F4E9DA]">
        <Hero />
        <Manifesto />
        <TheMethod />
        <Signatures dishes={dishes} onOpenMenu={() => setMenuOpen(true)} />
        <RoomPortal />
        <InNumbers />
        <Journal />
        <ReserveFinale onReserve={() => setReserveOpen(true)} />
        <Footer onReserve={() => setReserveOpen(true)} />
      </main>
      <ReserveModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
      <FullMenuModal open={menuOpen} onClose={() => setMenuOpen(false)} />
    </MotionConfig>
  );
}
