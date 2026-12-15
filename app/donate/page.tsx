import type { Metadata } from "next";
import Link from "next/link";
import { giving, mandir } from "@/content/site";
import { retirementHome } from "@/content/katha";
import { Bank, Mpesa } from "@/components/Giving";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Donate", description: `Donate to Shree Ram Mandir, Nairobi. M-Pesa Paybill ${giving.mpesa.paybill}, account ${giving.mpesa.account}.`, alternates: { canonical: "/donate" } };

export default function Donate() {
  return (
    <>
      <PageHead title="Donate" lead="Your gift supports the mandir, its seva and the proposed retirement home in Parklands." />
      <section className="section"><div className="wrap">
        <div className="split give">
          <div>
            <Mpesa />
            <div className="ussd"><h3>Without the M-Pesa menu</h3><p>On {giving.ussd.networks}, dial <strong>{giving.ussd.code}</strong>. {giving.ussd.step}.</p></div>
          </div>
          <Bank />
        </div>
        <p className="after">For a receipt or to say what your gift is for, email <a href={`mailto:${mandir.email}`}>{mandir.email}</a>. Check that the name shown is Shree Ram Mandir before you confirm a payment.</p>
      </div></section>
      <section className="cause"><div className="wrap cause-grid">
        <h2>{retirementHome.title}</h2>
        <div><p className="lead">The proposed first-ever Mega Community Retirement Home, within the Ram Mandir premises in Parklands.</p><p>{retirementHome.line} {retirementHome.close}</p>
            <p>It will have 42 free beds for elders who cannot afford the cost, 142 more beds, and a hospital. The estimated cost is KES 1 billion.</p>
            <Link className="btn btn-gold" href="/retirement-home">See the plans</Link></div>
      </div></section>
    </>
  );
}
