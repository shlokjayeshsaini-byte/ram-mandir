import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { giving, mandir } from "@/content/site";
export const metadata: Metadata = { title: "No connection", robots: { index: false } };
export default function Offline() {
  return (<><PageHead title="You are offline" lead="Pages you have already visited remain available. Other pages will open once you are connected again." /><section className="section"><div className="wrap"><p className="lead">Mandir office: <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a></p><p>M-Pesa Paybill {giving.mpesa.paybill}, account {giving.mpesa.account}</p></div></section></>);
}
