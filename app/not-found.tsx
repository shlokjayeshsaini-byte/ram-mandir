import Link from "next/link";
import { PageHead } from "@/components/PageHead";
export default function NotFound() {
  return (<><PageHead title="This page is not here" lead="It may have moved when the website was rebuilt." /><section className="section"><div className="wrap"><Link className="btn" href="/">Go to the home page</Link></div></section></>);
}
