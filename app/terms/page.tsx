import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use – Atlas",
  description: "The terms for using the Atlas website.",
  alternates: { canonical: `${SITE_URL}/terms/` },
};

const SECTIONS = [
  { h: "Using the site", p: ["You may browse and share this site for lawful purposes. Do not attempt to disrupt it, gain unauthorised access to it, or sign up an email address that is not yours."] },
  { h: "Information about Atlas", p: ["The site describes Atlas, atlas-web and TASC. Code samples, diagrams and demos are illustrative. Features and names may change, and nothing here is a promise of availability."] },
  { h: "Software licences", p: ["These terms cover the website only. They do not grant a licence to any Atlas software. Software is governed by the licence that comes with it."] },
  { h: "Content", p: ["The text, design and graphics on this site belong to Atlas or their respective owners. Do not present them as your own. Names and trademarks of others belong to their owners."] },
  { h: "Email updates", p: ["If you sign up, you agree to receive occasional release notes, breaking change alerts and security updates. You can opt out at any time. The Privacy Policy explains how your data is handled."] },
  { h: "No warranty", p: ["The site is provided as is and as available. To the extent the law allows, we make no warranties about its accuracy, availability or fitness for a particular purpose."] },
  { h: "Limitation of liability", p: ["To the extent the law allows, we are not liable for indirect or consequential loss arising from your use of the site. Nothing in these terms limits liability that cannot be limited by law."] },
  { h: "Changes", p: ["We may update these terms. The date at the top shows the latest version. Continuing to use the site after a change means you accept it."] },
];

export default function Terms() {
  return <LegalPage title="Terms of Use" updated="4 December 2026" intro="Atlas is a product of JR. These terms apply when you use the Atlas website. If you do not agree with them, please do not use the site." sections={SECTIONS} />;
}
