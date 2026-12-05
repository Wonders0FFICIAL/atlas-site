import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { BEEHIIV_EMBED, EMAIL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy – Atlas",
  description: "How Atlas handles your data.",
  alternates: { canonical: `${SITE_URL}/privacy/` },
};

const hosted = BEEHIIV_EMBED.trim() !== "";

const SIGNUP = hosted
  ? "The signup form is provided by beehiiv, the service that stores our mailing list and sends our updates. It receives your email address, may process technical data such as your IP address, and may ask you to confirm your signup."
  : "The signup form does not send anything to a server on this site. It opens a draft in your own mail app, and we receive nothing unless you send it.";

const SECTIONS = [
  { h: "What we collect", p: ["If you email us or sign up for updates, we receive your email address, your name if your mail app includes it, and whatever you write in the message.", SIGNUP] },
  { h: "How we use it", p: ["We use your address to send occasional release notes, breaking change alerts and security updates, and to reply to your messages. We rely on your consent for updates.", "We do not sell your personal data or use it for advertising."] },
  { h: "Cookies and analytics", p: [hosted ? "This site does not run its own analytics or advertising trackers. The embedded beehiiv signup form may set cookies or use similar technology, as described in beehiiv's own privacy policy. Fonts are served from the site itself." : "This site does not set cookies and does not run analytics or advertising trackers. Fonts are served from the site itself."] },
  { h: "Service providers", p: [`The site is hosted on Vercel, which may process technical data such as your IP address, browser details and request times in order to deliver and protect the site. Our email provider processes the messages you send us.${hosted ? " beehiiv stores our mailing list and sends our updates." : ""} These providers may process data in countries other than yours.`] },
  { h: "How long we keep it", p: ["We keep your signup address until you opt out or we stop sending updates. We keep other messages only as long as we need them to deal with your enquiry or to meet a legal obligation."] },
  { h: "Your choices and rights", p: [`You can opt out at any time${hosted ? " using the unsubscribe link in any update, or" : ""} by emailing ${EMAIL} with the word unsubscribe.`, "You can also ask to see, correct or delete the personal data we hold about you, or withdraw your consent. Depending on where you live, you may have further rights, including the right to complain to a data protection authority."] },
  { h: "Children", p: ["This site is not directed at children, and we do not knowingly collect their personal data. If you believe a child has sent us data, email us and we will delete it."] },
  { h: "Changes", p: ["We may update this policy. The date at the top shows the latest version."] },
];

export default function Privacy() {
  return <LegalPage title="Privacy Policy" updated="4 December 2026" intro="Atlas is a product of JR. This policy explains what personal data Atlas receives through this website, why, and what you can do about it." sections={SECTIONS} />;
}
