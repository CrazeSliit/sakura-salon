import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/data";

export const metadata: Metadata = { title: "Terms & conditions" };

// TODO: replace with the salon's terms (booking, cancellation, payment) before launch.
export default function Terms() {
  return (
    <LegalPage title="Terms & conditions">
      <p>[Placeholder — replace with the salon&apos;s booking and cancellation terms.]</p>
      <p>
        For any questions, contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a> or{" "}
        <a href={contact.phoneHref}>{contact.phone}</a>.
      </p>
    </LegalPage>
  );
}
