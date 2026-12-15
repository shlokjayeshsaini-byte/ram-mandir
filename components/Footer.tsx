import Link from "next/link";
import { giving, mandir, mandirNav, nav } from "@/content/site";
import { ArchRow } from "./Arch";

export function Footer() {
  return (
    <footer className="footer">
      <ArchRow />
      <div className="footer-body"><div className="wrap footer-grid">
        <div>
          <p lang="hi" className="footer-hi">जय श्री राम</p>
          <address>
            <b>{mandir.fullName}</b><br />{mandir.street}<br />{mandir.poBox}<br />
            <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>{mandir.phoneLocal}</a><br />
            <a href={`mailto:${mandir.email}`}>{mandir.email}</a>
          </address>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <ul>{nav.filter((l) => l.href !== "/about").map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          <ul>{mandirNav.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/donate">Donate</Link></li></ul>
          <ul><li><a href={mandir.facebook}>Facebook</a></li><li><Link href="/app">Get the app</Link></li><li><Link href="/privacy">Privacy</Link></li></ul>
        </nav>
        <p>M-Pesa Paybill<br /><b className="footer-no">{giving.mpesa.paybill}</b><br />Account {giving.mpesa.account}</p>
      </div></div>
    </footer>
  );
}
