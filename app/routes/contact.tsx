import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "wolverine" },
    { name: "description", content: "online fashion store" },
  ];
}

export default function Contact() {
  return (
    <></>
  );
}