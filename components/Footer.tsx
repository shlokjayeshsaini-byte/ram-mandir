import Link from "next/link";
import { giving, mandir, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p lang="hi" className="footer-hi">{mandir.hindi}</p>
          <p>{mandir.fullName}</p>
        </div>
        <address>
          {mandir.street}<br />{mandir.city}, {mandir.country}<br />{mandir.poBox}<br />
          <a href={`mailto:${mandir.email}`}>{mandir.email}</a>
          {mandir.phone ? <><br /><a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phone}</a></> : null}
        </address>
        <nav aria-label="Footer">
          <ul>
            {[...nav, { href: "/donate", label: "Donate" }, { href: "/privacy", label: "Privacy" }].map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
            <li><a href={mandir.facebook}>Facebook</a></li>
          </ul>
        </nav>
        <p>M-Pesa Paybill {giving.mpesa.paybill}<br />Account {giving.mpesa.account}</p>
      </div>
    </footer>
  );
}
