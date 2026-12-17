import type { Metadata } from "next";
import Link from "next/link";
import { giving, mandir } from "@/content/site";
import { krishna } from "@/content/photos";
import { Bank, Mpesa } from "@/components/Giving";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Donate", description: `Donate to Shree Ram Mandir, Nairobi. M-Pesa Paybill ${giving.mpesa.paybill}, account ${giving.mpesa.account}.`, alternates: { canonical: "/donate" } };

export default function Donate() {
  return (
    <>
      <PageHead title="Donate" lead="Your donation supports worship at the mandir, its seva to the community and the proposed home for our Hindu elders." shot={krishna} sections={[["kenya", "From Kenya"], ["abroad", "From abroad"]]} />
      <section className="section"><div className="wrap split">
        <div id="kenya"><h2>From Kenya</h2><Mpesa /><Mpesa project /><h3 className="gap-t">By USSD: dial {giving.ussd.code}</h3><p>On {giving.ussd.networks}. {giving.ussd.step}.</p></div>
        <div id="abroad"><h2>From abroad</h2><Bank /></div>
      </div>
      <div className="wrap"><p className="gap-t">Before confirming, please check that the name shown is Shree Ram Mandir. To request a receipt, or to dedicate your donation to a particular seva, please call {mandir.phoneLocal} or email <a href={`mailto:${mandir.email}`}>{mandir.email}</a>.</p><p>With gratitude to all who support the mandir. <Link href="/donations#donors">View our donors</Link></p></div></section>
      <section className="home-band"><div className="wrap band-split"><h2>A home for our Hindu elders</h2><div><p className="lead">A community centre beside the mandir, with a home of 142 beds for our Hindu elders, 42 beds to be offered free of cost to those in need, and a medical centre. The estimated cost is KES 1 billion.</p><div className="actions"><Link className="btn btn-gold" href="/retirement-home">View the plans</Link></div></div></div></section>
    </>
  );
}
