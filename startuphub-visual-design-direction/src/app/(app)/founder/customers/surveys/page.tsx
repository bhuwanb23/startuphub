import type { Metadata } from "next";
import { FounderShell } from "@/users/startup/startup";
import { CustomerSurveys } from "@/users/startup/components/customers/surveys";

export const metadata: Metadata = { title: "Surveys · Lumen AI" };

export default function Page() {
  return (
    <FounderShell title="Surveys">
      <CustomerSurveys />
    </FounderShell>
  );
}
