import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { startups } from "@/views/explore/startups/constants/startups";

export function generateStaticParams() {
  return startups.map((s) => ({ slug: s.slug }));
}

export const metadata: Metadata = {
  title: "Startup Profile — StartupHub",
  description: "Verified startup profiles unlock after you join StartupHub.",
};

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  await params;
  redirect("/explore/startups");
}
