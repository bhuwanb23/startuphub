import type { Metadata } from "next";
import { FounderShell } from "@/users/startup/startup";
import { Fundraising } from "@/users/startup/components/funding/fundraising";

export const metadata: Metadata = { title: "Fundraising · Lumen AI" };

export default function Page() {
  return (
    <FounderShell title="Fundraising">
      <Fundraising />
    </FounderShell>
  );
}
