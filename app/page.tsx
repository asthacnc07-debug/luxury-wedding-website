import Experience from "@/components/Experience";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { AudioProvider } from "@/components/providers/AudioProvider";

export default function Home() {
  return (
    <AudioProvider>
      <SmoothScroll>
        <Experience />
      </SmoothScroll>
    </AudioProvider>
  );
}
