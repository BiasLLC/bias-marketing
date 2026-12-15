import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: 'Purchases & Subscriptions', robots: { index: true, follow: true } };
export default function Page() { return <LegalPage title='Purchases & Subscriptions'>
    <p>Study beta disclosures refer to TestFlight 1.4 (15) and its staging service. See the <a href="/study/privacy">Study TestFlight privacy policy</a>. This is not a production App Store release.</p>
    <h2>Writer and Writer Pro</h2>
    <p>U.S. pricing is $3.99 once for Writer and $29.99 per year for Writer Pro. Writer provides one workspace for your writing, organized with #tags, without a subscription. Pro adds separate projects and Reference Documents. Without Pro, other existing projects remain available to read, preview, print, back up, and export. Local prices and available offers are shown by Apple before purchase.</p>
    <p>The 14-day trial is an introductory offer on the annual Writer Pro subscription for eligible Apple accounts. It starts only when the user selects the offer and confirms the subscription, not automatically on installation. It renews annually at the displayed localized price unless canceled.</p>
    <h2>Study beta and planned retail offer</h2>
    <p>Study 1.4 (15) uses a staging service. The approved product offer is a one-time sample of five successful explanations and one successful AI import, followed by optional Pro AI at $3.99 per month for up to 2,000 explanations and 20 imports monthly. These are planned retail terms, not a statement of live App Store availability. Local tools remain free.</p>
    <p>There is no separate Voice offer or 14-day subscription trial in the approved design. Personal Claude keys are available only after Apple confirms adulthood; Anthropic bills personal-key use separately. If you have a subscription from an earlier beta or release, check its status in Apple subscription settings and contact support about your build’s access. Do not assume that updating or deleting the app cancels an existing subscription.</p>
    <h2>Prices and payment</h2>
    <p>Prices above are in U.S. dollars. Local prices, taxes, eligibility, and available offers are shown by Apple before you confirm a purchase. Payment is charged to your Apple Account when you authorize a purchase, subject to any offer displayed by Apple.</p>
    <h2>Automatic renewal and trials</h2>
    <p>Auto-renewable subscriptions renew for the same billing period unless canceled. Apple shows the renewal price and date in your subscription settings. If you accept a subscription free trial or introductory offer, the subscription renews at the disclosed price after that offer unless canceled. For a free or discounted Apple subscription trial, cancel at least 24 hours before it ends.</p>
    <h2>Manage or cancel</h2>
    <p><a href="https://apps.apple.com/account/subscriptions">Open Apple subscription settings →</a></p>
    <p>On iPhone or iPad, open Settings, tap your name, then Subscriptions. Select the subscription to manage it. Deleting the app or contacting BIAS does not cancel Apple billing. Access after cancellation follows the end date shown by Apple; trial access may end when you cancel.</p>
    <h2>Restore purchases</h2>
    <p>Use the same Apple Account that made the purchase and choose Restore Purchases in the app&apos;s purchase or settings screen, where available. Restoration does not create a new purchase. If an eligible purchase is not recognized, contact <a href="mailto:support@bias.pub">support@bias.pub</a> with the app name and a description of the problem. Never send your Apple password or full payment details.</p>
    <h2>Refunds</h2>
    <p>For purchases billed by Apple, request a refund at <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>. Apple determines eligibility under its policies and applicable law. BIAS cannot promise that Apple will approve a refund.</p>
    <h2>TestFlight and upcoming apps</h2>
    <p>Writer 2.0 is available on the App Store. Study is in public beta. Script is coming soon. TestFlight in-app purchases use Apple’s sandbox and do not charge real money. A sandbox trial or purchase does not establish the final retail price or entitlement. Existing real App Store subscriptions are separate. Always check which build and purchase screen you are using.</p>
  </LegalPage>; }
