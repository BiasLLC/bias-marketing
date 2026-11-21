import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: 'Terms of Use', robots: { index: true, follow: true } };
export default function Page() { return <LegalPage title='Terms of Use'>
    <p>Study beta disclosures refer to TestFlight 1.4 (15) and its staging service. See the <a href="/study/privacy">Study TestFlight privacy policy</a>. This is not a production App Store release.</p>
    <p>These terms cover BIAS Writer (including Writer Pro), BIAS Study, BIAS Script, and the BIAS website, provided by BIAS LLC. Business mailing address: 2800 E Enterprise Ave Ste 333, Appleton, WI 54913, United States. Questions: <a href="mailto:info@bias.pub">info@bias.pub</a>.</p>
    <h2>App license</h2>
    <p>For apps downloaded through the App Store, Apple&apos;s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard End User License Agreement</a> governs the software license unless a custom license is specified for that app in the App Store. These terms supplement the applicable license for BIAS services and the website; they do not replace Apple&apos;s terms or limit rights that cannot lawfully be excluded.</p>
    <h2>Your writing and study material</h2>
    <p>You retain your rights in the content you create or import. You must have permission to use the material you submit. BIAS does not acquire ownership of your writing. When you request a service such as an AI explanation or contact support, you authorize processing of the material needed to fulfill that request, as described in the <a href="/privacy">Privacy Policy</a>.</p>
    <h2>Purchases and optional subscriptions</h2>
    <p>Writer has planned U.S. launch pricing of $3.99 once, with an optional Writer Pro subscription at $29.99 per year, subject to final App Store confirmation. Eligible accounts may choose a 14-day Pro introductory trial that starts upon subscription confirmation and renews annually at the displayed price unless canceled. Study beta uses a staging service; its approved future retail offer is described on the Purchases &amp; Subscriptions page. These are advertised U.S. dollar prices; the App Store purchase confirmation shows the applicable local price and billing terms. Script is coming soon; no Script subscription price is offered here.</p>
    <p>Auto-renewable subscriptions continue until canceled. Billing and purchase authorization are handled by Apple. A one-time purchase is not an auto-renewing subscription. See <a href="/subscriptions">Purchases &amp; Subscriptions</a> for renewal, cancellation, restoration, and refund information.</p>
    <h2>AI-assisted features</h2>
    <p>AI-generated explanations and other AI output can be inaccurate or incomplete. Check output against your source material. Study is a learning tool; its output is not a substitute for professional advice or independent verification. Do not submit material you are not entitled to share with the disclosed service providers.</p>
    <h2>Study online services and personal keys</h2>
    <p>Study TestFlight 1.4 (15) uses Claude only. Online AI requires user approval and an eligible Apple Declared Age Range result. Ineligible or unavailable results leave local tools available. The staging service permits eligible teens with additional filtering; production teen access and regional rules remain under review.</p>
    <p>Personal Claude API keys require Apple confirmation of adulthood. Requests go directly to Anthropic under your provider agreement, including its charges and data practices. Speech is on-device with no automatic cloud-recognition fallback. See the <a href="/study/privacy">beta privacy policy</a> for retained operational records and voluntary reports.</p>
    <h2>Acceptable use</h2>
    <p>Use the apps and website lawfully. Do not infringe others&apos; rights, distribute malicious code, interfere with services, circumvent access controls, or use contact forms to send spam. Software license restrictions and any statutory exceptions are governed by the applicable EULA and law.</p>
    <h2>Storage, availability, and backups</h2>
    <p>You are responsible for maintaining copies of important work. Device storage, iCloud, network connections, and third-party services can affect availability and synchronization. Keep backups before testing beta software or making major changes to your library.</p>
    <h2>Beta versions</h2>
    <p>TestFlight versions are for testing and may change, contain errors, or expire. A beta invitation does not promise a release date or permanent access to paid features. TestFlight participation is also subject to Apple&apos;s applicable terms.</p>
    <h2>Consumer rights and liability</h2>
    <p>Nothing in these terms excludes mandatory consumer rights, statutory warranties, or liability that cannot legally be limited. Software warranty and liability provisions are set out in the applicable EULA. Contact support if the app or a paid service is not working as expected.</p>
    <h2>Changes and contact</h2>
    <p>We will identify revised terms by their effective date and provide additional notice where required. Changes do not override existing purchase rights or mandatory legal protections. For app assistance, contact <a href="mailto:support@bias.pub">support@bias.pub</a>; for other questions, use our <a href="/contact">contact form</a>.</p>
  </LegalPage>; }
