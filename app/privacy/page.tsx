import type { Metadata } from "next";
import { mandir } from "@/content/site";
import { PageHead } from "@/components/PageHead";
export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };
export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy" lead="How this website cares for your information." />
      <section className="section"><div className="wrap narrow">
        <p>This website sets no tracking cookies and carries no advertising.</p>
        <p>The community centre video is hosted by YouTube. Nothing loads from YouTube until you choose to play it, and YouTube&apos;s own privacy terms then apply.</p>
        <p>When you use the contact form, your name, email, phone number and message are emailed to the mandir so that we can reply. The email is delivered by a service called Resend. The website itself does not store your message.</p>
        <p>Donations are made through M-Pesa or your bank. This website never sees your payment details.</p>
        <p>To see, correct or delete the information the mandir holds about you, please email <a href={`mailto:${mandir.email}`}>{mandir.email}</a>.</p>
      </div></section>
    </>
  );
}
