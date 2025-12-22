import type { Route } from "./+types/home";
import Homepage from "~/homepage/page";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "wolverine" },
    { name: "description", content: "online fashion store" },
  ];
}

export default function Home() {
  return (
    <>
     <Homepage />
    </>
  );
}
