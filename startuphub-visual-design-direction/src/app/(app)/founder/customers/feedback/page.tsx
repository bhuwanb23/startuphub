import type { Metadata } from "next";
import { FounderShell } from "@/users/startup/startup";
import { Feedback } from "@/users/startup/components/customers/feedback";

export const metadata: Metadata = { title: "Feedback & Sentiment · Lumen AI" };

export default function Page() {
  return (
    <FounderShell title="Feedback & Sentiment">
      <Feedback />
    </FounderShell>
  );
}
