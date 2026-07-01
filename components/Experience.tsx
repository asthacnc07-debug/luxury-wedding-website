"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import DoorUnlock from "@/components/screens/DoorUnlock";
import GaneshBlessing from "@/components/screens/GaneshBlessing";
import NameReveal from "@/components/screens/NameReveal";
import ChandanScratch from "@/components/screens/ChandanScratch";
import GrahaShanti from "@/components/screens/GrahaShanti";
import JoinHands from "@/components/screens/JoinHands";
import CouplePhoto from "@/components/screens/CouplePhoto";
import WeddingDate from "@/components/screens/WeddingDate";
import PhereCeremony from "@/components/screens/PhereCeremony";
import Rsvp from "@/components/screens/Rsvp";
import VenueMap from "@/components/screens/VenueMap";
import FinalBlessing from "@/components/screens/FinalBlessing";

import VelvetSwag from "@/components/ui/VelvetSwag";
import FloatingPetals from "@/components/ui/FloatingPetals";
import GoldDust from "@/components/ui/GoldDust";
import OrnateFrame from "@/components/ui/OrnateFrame";
import MusicToggle from "@/components/ui/MusicToggle";
import NavDots from "@/components/ui/NavDots";

/**
 * Orchestrates the whole experience: the door gate first, then the
 * vertical cinematic scroll, with global atmosphere layered on top.
 */
export default function Experience() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <>
      <DoorUnlock onComplete={() => setUnlocked(true)} />

      {/* Global atmosphere — only after unlock, to keep the gate clean */}
      {unlocked && (
        <>
          <GoldDust />
          <FloatingPetals count={26} />
          <OrnateFrame />
          <MusicToggle />
          <NavDots visible={unlocked} />
        </>
      )}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: unlocked ? 1 : 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        aria-hidden={!unlocked}
      >
        {/* Ganesh → scroll, joined by a velvet swag draped over the seam */}
        <div className="relative">
          <GaneshBlessing />

          {/* velvet cloth draped across the seam — hides the join between scenes */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 z-[30] -translate-y-[46%]"
            style={{ top: "100svh" }}
          >
            <VelvetSwag />
          </div>

          {/* scroll-down cue, on the lower edge of the cloth */}
          <div
            className="pointer-events-none absolute inset-x-0 z-[31] flex flex-col items-center gap-1"
            style={{ top: "calc(100svh + 2vh)" }}
          >
            <span className="font-sans text-[10px] uppercase tracking-luxe text-gold-light/90 drop-shadow">
              Scroll down
            </span>
            <span className="animate-bounce text-gold-light drop-shadow">↓</span>
          </div>

          <NameReveal />
        </div>
        <ChandanScratch />
        <GrahaShanti />
        <JoinHands />
        <CouplePhoto />
        <WeddingDate />
        <PhereCeremony />
        <Rsvp />
        <VenueMap />
        <FinalBlessing />
      </motion.main>
    </>
  );
}
