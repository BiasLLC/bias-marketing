import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "BIAS Study — TestFlight Privacy Policy", robots: { index: true, follow: true } };
export default function StudyPrivacy() {
  return <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
    <Link href="/study" className="underline underline-offset-4">← BIAS Study</Link>
    <h1 className="text-4xl font-semibold tracking-tight mt-6">Study TestFlight privacy policy</h1>
    <p className="mt-3 text-sm text-[var(--bias-gray)]">Effective November 20, 2026 · BIAS Study 1.4 (15)</p>
    <aside className="my-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed">This policy describes TestFlight 1.4 (15) and its staging service. Study is in beta; this is not a production App Store release.</aside>
    <article className="space-y-5 leading-relaxed [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:pt-5 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2">
      <p>BIAS LLC provides Study. Business mailing address: 2800 E Enterprise Ave Ste 333, Appleton, WI 54913, United States. Contact <a href="mailto:info@bias.pub?subject=Privacy%20request">info@bias.pub</a> for privacy questions or data requests.</p>
      <h2>Scope of this beta</h2>
      <p>This policy covers the uploaded TestFlight build 1.4 (15) and the BIAS staging service used by that build. Beta behavior may change. Production teen access and regional-age rules remain under review; this policy does not promise production availability.</p>
      <p>Website contact messages, beta email signups, provider services, and general privacy requests are also covered by the <a href="/privacy">BIAS Privacy Policy</a>.</p>
      <h2>Your local study material</h2>
      <p>No BIAS account is required. Your local libraries, CSV imports, quizzes, progress, and local tools work without online AI. Study libraries do not currently synchronize through iCloud. Ordinary CSV import does not send study content to BIAS or an AI provider.</p>
      <h2>Consent and age eligibility</h2>
      <p>Online AI requires your approval and an eligible result from Apple&apos;s Declared Age Range service. Study requests an age range, not your birthday, Apple Account password, government ID, credit-card details, or Screen Time passcode. The age result remains in memory for up to six hours and is not persisted.</p>
      <p>Users under 13, below the configured regional minimum, declining to share an age range, or receiving an unavailable result remain local-only. The staging service permits eligible teen AI with additional input and output filtering. Connecting a personal Claude API key is available only after Apple confirms adulthood. The App Store content rating is separate from online-AI eligibility.</p>
      <h2>AI providers and routing</h2>
      <p>Anthropic Claude is the only enabled AI provider. Bundled sample and Pro requests pass through a BIAS Cloudflare Worker to Anthropic. With your own Claude key, the applicable study text and key go directly from your device to Anthropic; neither passes through the BIAS Worker. Anthropic bills personal-key usage separately.</p>
      <p>Claude keys are stored in device-only iOS Keychain storage and do not migrate through backups or iCloud. Gemini, OpenAI, and Kimi are removed; saved keys for those providers are deleted during migration.</p>
      <h2>Information sent for AI</h2>
      <p>For an explanation, Study sends the question, four answer options, correct-answer and selected-answer indices, and requested explanation depth.</p>
      <p>For an AI-assisted import, Study sends extracted source text of up to 60,000 characters, optional context of up to 300 characters, and optional instructions of up to 1,000 characters. PDF text extraction and photo OCR happen on-device. The original PDF or photograph is not uploaded; the extracted text is uploaded when you proceed with AI import.</p>
      <p>Bundled requests also include the teen/adult band, app version, App Attest material, a DeviceCheck token for sample eligibility, and StoreKit transaction proof when checking Pro access. These support eligibility, integrity, and usage checks.</p>
      <p>Cloudflare processes network metadata, including your IP address. The Worker uses the IP address only as a challenge rate-limit key and does not write it to BIAS databases.</p>
      <h2>On-device voice</h2>
      <p>Reading aloud uses Apple&apos;s on-device speech synthesis. Spoken answers explicitly require on-device recognition, with no automatic cloud-speech fallback. Speech audio is not sent to BIAS or a cloud-recognition provider. Use tap or typed answers when on-device recognition is unavailable.</p>
      <h2>What BIAS retains</h2>
      <p>BIAS does not persist ordinary imported material, questions, answers, prompts, or AI responses on its backend. Content is processed in memory, responses are marked no-store, and Worker invocation logs and traces are disabled. Voluntary reports described below are a separate, explicit submission.</p>
      <p>BIAS retains the following operational records. Pseudonymous does not mean anonymous, and these records are distinct from ordinary study content.</p>
      <ul>
        <li><strong>Device ledger — indefinite:</strong> App Attest key ID and public key, registration time, environment, assertion counter, sample status and counts, and rate-limit timestamps. Challenges expire after two minutes and are pruned on later use.</li>
        <li><strong>Subscription ledger — indefinite:</strong> StoreKit environment, original transaction ID within a monthly bucket identifier, usage totals, and short-lived reservations. Old monthly buckets do not yet have an automated purge.</li>
        <li><strong>Spend ledger — indefinite:</strong> estimated aggregate AI spending by UTC day.</li>
        <li><strong>DeviceCheck:</strong> Apple retains the staging sample-used bit. BIAS does not store the DeviceCheck token.</li>
        <li><strong>Cloudflare metrics:</strong> aggregate request and performance metrics may remain available for up to three months. See <a href="https://developers.cloudflare.com/workers/observability/metrics-and-analytics/">Cloudflare&apos;s metrics documentation</a>.</li>
      </ul>
      <h2>Anthropic retention and training</h2>
      <p>Both bundled AI and personal-key AI use Anthropic&apos;s commercial API. Its standard policy normally deletes inputs and outputs within 30 days, with exceptions for policy enforcement, legal obligations, and other applicable service or contractual requirements. Flagged content may be retained for up to two years, and trust and safety classifications for up to seven years. A zero-data-retention agreement has not been verified for BIAS or personal-key accounts. See <a href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data">Anthropic&apos;s retention policy</a>.</p>
      <p>Commercial API inputs and outputs are not used for training by default. Opt-in or feedback submitted to Anthropic can change that treatment. Study&apos;s report feature sends reports to BIAS, not Anthropic&apos;s feedback system. See <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training">Anthropic&apos;s training policy</a>.</p>
      <h2>Voluntary AI reports</h2>
      <p>Before you submit a report, Study shows the exact content and asks for confirmation. Reports include a category, optional note, teen/adult band, feature type, question and answer options, selected answer where applicable, and the reported explanation or generated-question description. Imported-question reports do not include the original source material.</p>
      <p>Reports are stored in the staging D1 database for up to 90 days and purged daily after expiration. You can delete a report sooner from Settings. The server stores a hash of its deletion token; the actual token and receipt remain in device-only Keychain storage. Report rows do not include the App Attest key, IP address, Apple ID, or personal API key.</p>
      <p>Reports may need longer preservation where required by law, including legally mandated child-safety reporting.</p>
      <h2>Your choices and requests</h2>
      <p>You can decline online AI and continue using local tools. Manage microphone and speech-recognition permissions in Apple settings. Delete voluntary reports through Study Settings, or contact <a href="mailto:info@bias.pub?subject=Privacy%20request">info@bias.pub</a> about access, correction, or deletion of information held by BIAS. We may need information to locate a record and verify a request; legal retention requirements may apply. Do not send passwords or API keys.</p>
      <p>You can revoke a personal Claude API key through Anthropic. Revocation does not erase material already processed by Anthropic. Uninstalling Study does not necessarily delete Keychain entries or BIAS operational records.</p>
    </article>
  </div>;
}
