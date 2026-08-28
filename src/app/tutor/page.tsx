import type { Metadata } from "next";

import { TutorExperience } from "@/components/sites/studdo-com-br-1bb663fb/tutor-1b2befcd/TutorExperience";

export const metadata: Metadata = {
  title: "Tutor Studdo — vamos pensar juntos",
  description: "Uma sessão de estudo guiada, no ritmo de quem está aprendendo.",
};

export default function TutorPage() {
  return <TutorExperience />;
}
