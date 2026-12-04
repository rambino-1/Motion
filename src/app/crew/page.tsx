import type { Metadata } from "next";
import { Crew } from "./Crew";
import { en } from "@/i18n/messages/en";

export const metadata: Metadata = {
  title: `${en.crew.title} — MyVibe`,
  openGraph: { title: `${en.crew.title} — MyVibe`, description: en.meta.description, images: [{ url: "/api/og", width: 1200, height: 630 }] },
};

type Props = { searchParams: Promise<{ m?: string }> };

export default async function CrewPage({ searchParams }: Props) {
  return <Crew raw={(await searchParams).m ?? ""} />;
}
