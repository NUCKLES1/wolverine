import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "wolverine" },
    { name: "description", content: "online fashion store" },
  ];
}

export default function Collections() {
  return (
    <Welcome />
  );
}