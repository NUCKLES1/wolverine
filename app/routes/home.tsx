import type { Route } from "./+types/home";
import { HeroSection } from "../sections/hero/HeroSection";
import { Explore } from "../sections/explore/Explore";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "wolverine" },
    { name: "description", content: "online fashion store" },
  ];
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <Explore />
    </>
  );
}
