import type { Metadata } from "next";
import { Compare } from "./Compare";
import { en } from "@/i18n/messages/en";
import { VIBE_CODE } from "@/lib/vibe/archetypes";
import { parseMember } from "@/lib/vibe/links";

type Props = { searchParams: Promise<{ a?: string; b?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { a, b } = await searchParams;
  const A = a ? parseMember(a) : null;
  const B = b ? parseMember(b) : null;
  if (!A || !B) return {};
  const title = `${en.vibes[A.id].name} + ${en.vibes[B.id].name} — MyVibe`;
  return { title, openGraph: { title, description: en.meta.description, images: [{ url: `/api/og?v=${VIBE_CODE[A.id]}&b=${VIBE_CODE[B.id]}`, width: 1200, height: 630 }] } };
}

export default async function ComparePage({ searchParams }: Props) {
  const { a, b } = await searchParams;
  return <Compare a={a ?? ""} b={b ?? ""} />;
}
