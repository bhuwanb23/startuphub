import type { Metadata } from "next";
import { FounderShell } from "@/users/startup/startup";
import { Customers } from "@/users/startup/components/customers/customers";

export const metadata: Metadata = { title: "Customers · Lumen AI" };

export default function Page() {
  return (
    <FounderShell title="Customers">
      <Customers />
    </FounderShell>
  );
}
