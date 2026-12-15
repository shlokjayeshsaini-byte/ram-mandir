import { giving } from "@/content/site";
import { CopyValue } from "./CopyValue";

export function Mpesa() {
  return (
    <div className="mpesa">
      <h3>M-Pesa Paybill</h3>
      <dl>
        <div><dt>Paybill number</dt><dd><CopyValue value={giving.mpesa.paybill} label="Paybill number" /></dd></div>
        <div><dt>Account number</dt><dd><CopyValue value={giving.mpesa.account} label="account number" /></dd></div>
      </dl>
    </div>
  );
}
export function Bank() {
  return (
    <div className="bank">
      <h3>Bank transfer</h3>
      <dl>{giving.bank.map((b) => <div key={b.label}><dt>{b.label}</dt><dd>{b.value}</dd></div>)}</dl>
      <CopyValue hide value={giving.bank.map((b) => `${b.label}: ${b.value}`).join("\n")} label="all bank details" />
    </div>
  );
}
