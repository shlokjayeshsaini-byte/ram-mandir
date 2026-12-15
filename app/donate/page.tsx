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
      <PageHead title="Donate" lead="Your gift keeps the lamps lit, the kitchen cooking, and helps us build a home for our elders." shot={krishna} sections={[["kenya", "From Kenya"], ["abroad", "From abroad"]]} />
      <section className="section"><div className="wrap split">
        <div id="kenya"><h2>From Kenya</h2><Mpesa /><h3 className="gap-t">Or dial {giving.ussd.code}</h3><p>On {giving.ussd.networks}. {giving.ussd.step}.</p></div>
        <div id="abroad"><h2>From abroad</h2><Bank /></div>
      </div>
      <div className="wrap"><p className="gap-t">Before you confirm, check that the name shown is Shree Ram Mandir. For a receipt, or to say what your gift is for, call {mandir.phoneLocal} or email <a href={`mailto:${mandir.email}`}>{mandir.email}</a>.</p></div></section>
      <section className="home-band"><div className="wrap band-split"><h2>A home for our elders</h2><div><p className="lead">42 free beds, 142 more beds and a hospital, beside the mandir. The estimated cost is KES 1 billion.</p><div className="actions"><Link className="btn btn-gold" href="/retirement-home">See the plans</Link></div></div></div></section>
    </>
  );
}
