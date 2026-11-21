import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: 'Privacy Choices & Data Requests', robots: { index: true, follow: true } };
export default function Page() { return <LegalPage title='Privacy Choices & Data Requests'>
    <p>Study beta disclosures refer to TestFlight 1.4 (15) and its staging service. See the <a href="/study/privacy">Study TestFlight privacy policy</a>. This is not a production App Store release.</p>
    <h2>Contact us about your data</h2>
    <p>To request access, correction, or deletion of information you supplied to BIAS, email <a href="mailto:info@bias.pub?subject=Privacy%20request">info@bias.pub</a> with the subject “Privacy request.” Identify the app or service and the email address used. Do not send passwords, API keys, or full payment information.</p>
    <p>We may ask for information needed to verify your request. The response and any retention required by law depend on the records involved and applicable law.</p>
    <h2>Files on your device and in iCloud</h2>
    <p>Use the app&apos;s document-management controls to remove your content. In Writer, archiving keeps a document that you can restore later. Deleting either an active or archived document permanently removes its file after confirmation, with no in-app Trash or Undo for permanent deletion. Review iCloud copies and backups separately before deleting anything important. Removing the app alone may leave files in iCloud.</p>
    <h2>Study data on your device</h2>
    <p>Study requires no BIAS account and does not sync libraries through iCloud. Claude keys are stored in device-only Keychain and do not migrate through backups or iCloud. Revoke an unwanted Claude key through Anthropic; do not assume uninstalling Study deletes Keychain entries. Saved Gemini, OpenAI, and Kimi keys are deleted during migration.</p>
    <h2>Email updates</h2>
    <p>Use the unsubscribe link in a beta update, or ask us to remove you from the list. A contact-form inquiry does not enroll you in the list.</p>
    <h2>AI features and permissions</h2>
    <p>You can decline online AI and continue local study. In build 15, speech synthesis and supported speech recognition are on-device, with no automatic cloud fallback. Manage microphone and speech-recognition permissions through Apple settings. Voluntary AI reports show their content before confirmation and can be deleted sooner from Study Settings; normal retention is up to 90 days with daily expiration cleanup, subject to legal preservation. Provider retention applies separately to previously processed requests.</p>
    <h2>Purchases and accounts</h2>
    <p>Data deletion and subscription cancellation are separate. <a href="https://apps.apple.com/account/subscriptions">Manage Apple subscriptions</a> to stop renewal. Writer, Script, and Study do not require a BIAS account. Your Apple Account and any personal Anthropic API account are managed separately through those providers.</p>
  </LegalPage>; }
