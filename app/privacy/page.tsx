import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy policy" };

// TODO: replace with the salon's reviewed privacy policy before launch.
export default function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <p>[Placeholder — replace with the salon&apos;s privacy policy.]</p>
      <p>
        When you send a booking request we receive the name, contact details and message you enter, and use them only to
        reply to you about your visit.
      </p>
      <p>
        Questions about your data? Email <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    </LegalPage>
  );
}
