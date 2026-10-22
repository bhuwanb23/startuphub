import type { Metadata } from "next";
import { FounderShell } from "@/users/startup/startup";
import { Segments } from "@/users/startup/components/customers/segments";

export const metadata: Metadata = { title: "Segments & Personas · Lumen AI" };

export default function Page() {
  return (
    <FounderShell title="Segments & Personas">
      <Segments />
    </FounderShell>
  );
}
