import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Landing } from "@/app/Landing";
import { en } from "@/i18n/messages/en";
import { absoluteUrl } from "@/lib/site";
import { fromCode, VIBE_CODE } from "@/lib/vibe/archetypes";
import { cleanName } from "@/lib/vibe/links";

type Props = { params: Promise<{ code: string }>; searchParams: Promise<{ n?: string }> };

/** Friend link: /v/<code>?n=<first name>. Archetype + optional first name only. */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const id = fromCode((await params).code);
  if (!id) return {};
  const name = cleanName((await searchParams).n);
  const code = VIBE_CODE[id];
  const title = en.meta.friendTitle(name, en.vibes[id].name);
  const description = en.vibes[id].line;
  const pageUrl = absoluteUrl(`/v/${code}${name ? `?n=${encodeURIComponent(name)}` : ""}`);
  const image = absoluteUrl(`/api/og?v=${code}`);
  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "MyVibe",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: en.vibes[id].name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function FriendPage({ params, searchParams }: Props) {
  const id = fromCode((await params).code);
  if (!id) notFound();
  const name = cleanName((await searchParams).n);
  return <Landing friend={{ id, name }} />;
}
