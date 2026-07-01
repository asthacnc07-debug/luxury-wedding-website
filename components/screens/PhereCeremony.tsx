"use client";

import ImageScreen from "@/components/ui/ImageScreen";

export default function PhereCeremony() {
  return (
    <ImageScreen
      id="phere"
      src="/images/phere.jpg"
      alt="Karan and Maitri taking the sacred pheras"
      from={1.08}
      to={1.18}
      duration={20}
      origin="center 60%"
    />
  );
}
