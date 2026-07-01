"use client";

import ImageScreen from "@/components/ui/ImageScreen";

export default function CouplePhoto() {
  return (
    <ImageScreen
      id="couple"
      src="/images/couple.jpg"
      alt="Karan and Maitri at their wedding"
      from={1.2}
      to={1.04}
      duration={18}
      origin="center 35%"
    />
  );
}
