# Publication and Apple documentation audit — November 20, 2026

This section supersedes the historical draft notes below. Owner confirmed today: Writer and Script have no third-party analytics, crash-reporting or online AI and no BIAS account; Study behavior is unchanged from its build-15 privacy handoff. Owner approved support/signup retention criteria and production Resend configuration. Current product prices remain explicitly planned launch prices, not verified retail offers.

## Website work

- Publish approved Writer screenshot design and current Writer/Study TestFlight links.
- Finalize shared Privacy, Terms, EULA explanation, purchase help, and privacy choices with November 20 effective date.
- Finalize Study build-15 beta privacy policy, keeping beta/staging scope and provider retention explicit.
- Correct help manuals: Writer/Writer Pro instead of Solo; ordinary Markdown files; delete from active or archive is permanent; no invented recovery period; correct trial trigger and planned prices. Script v1 excludes iPhone, sprint timer, PDF revision marks, and lossless FDX claims. Study CSV first, optional AI second, no iCloud sync or invented flashcard/learning features.
- Production Resend requires RESEND_API_KEY, RESEND_CONTACT_FROM, RESEND_SCRIPT_SEGMENT_ID. Never commit .env files or credentials.
- Framework/security updates: Next 16.4.6 and React 19.3.1; dependency audit clean at preparation. Remove unused gray-matter from help site.

## Apple fields and app checks still requiring App Store Connect/build verification

Website publication is not evidence these settings are complete. No App Store Connect metadata was changed by this website task.

| Item | URL/action |
| --- | --- |
| Writer privacy | https://bias.pub/privacy (existing app code uses equivalent www URL) |
| Study privacy | https://bias.pub/study/privacy; covers 1.4 (15) staging behavior |
| Support | https://bias.pub/support |
| Terms | https://bias.pub/terms |
| License | https://www.apple.com/legal/internet-services/itunes/dev/stdeula/ if no custom EULA is configured; explanation at /eula |
| Optional privacy choices | https://bias.pub/privacy-choices |
| Manuals | https://help.bias.pub/writer, /study, /script |
| TestFlight information | Beta App Description, Feedback Email, review contact, accurate What to Test and review notes |
| Subscriptions | Verify actual approved product names, local price, duration, benefits, trial eligibility, restore behavior, cancellation links, Terms and Privacy on paywall |
| Privacy labels | Complete data inventory for each binary and SDK; do not mark Study Data Not Collected merely because ordinary study content is not persisted by BIAS |
| Study review | Explain no BIAS account, local tools without AI, age gating, consent, adult-only personal keys, staging endpoint and limits. Verify provider youth-access agreement and regional implementation independently of website copy |
| App compliance | Privacy manifests and required-reason APIs, permission-purpose strings, age rating and regional age settings, export compliance, current supported devices |
| Existing customers | Confirm prior Pro/Voice entitlements and cancellation/migration messaging before changing their benefits |

## Primary sources checked

- Apple App Review Guidelines, sections 1.5, 3.1.2, 5.1.1, 5.1.2: https://developer.apple.com/app-store/review/guidelines/
- Privacy policy metadata and App Privacy: https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/
- TestFlight information: https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-test-information/
- Standard/custom EULA behavior: https://developer.apple.com/help/app-store-connect/manage-app-information/provide-a-custom-license-agreement/
- Anthropic API retention: https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- Anthropic API training: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training

Apple requires an accessible policy in metadata and the app, accurate data/sharing/retention/deletion disclosures, and explicit consent before sharing personal data with third-party AI. A website alone cannot establish compliance or guarantee review approval. The current Study deployment settings were owner-confirmed unchanged, not independently re-audited in Cloudflare in this task.

---

# Build-15 privacy reconciliation — October 21, 2026

Owner supplied implemented-behavior handoff for uploaded Study 1.4 (15), commit 09bd5b72, using https://api-staging.bias.pub/study/v1. Staging was verified at setup October 20; author could not re-query Cloudflare October 21, source unchanged. This website task has not independently attested deployment settings.

Prepared dedicated /study/privacy publication preview and reconciled shared privacy/choices/terms, Study product page, and Claude key guide. Old build-13 disclosure is retained only in explicitly historical /study/current-beta. Public launch not performed; policy preview is not effective yet. Need live HTTPS deployment and the exact URL entered in App Store Connect and linked from app.

Material details: Claude only (handoff model claude-haiku-5-5); BYOK adult-only and direct to Anthropic; device-only Keychain; other keys removed during migration; on-device-only speech. Age result memory up to six hours. Eligible teen AI on staging with filtering; production teen approval/regional table remain under review. No ordinary AI-content persistence by BIAS, but device/subscription/spend ledgers indefinite; no old-bucket purge. Apple DeviceCheck sample bit retained; Cloudflare aggregate metrics up to three months. Reports opt-in, D1 up to 90 days with daily expiration purge and earlier Settings deletion, legal-preservation exceptions. Deletion token hash server-side; receipt/token device-only Keychain. No claim of zero provider retention.

Anthropic retention/training documentation checked October 21. Report retention gap resolved; indefinite operational retention is actual staging behavior, not an implemented purge promise. Prior product quotas/prices remain approved direction; privacy handoff does not establish exact build-15 purchase screens or retail availability. Website-wide support/signup retention and Vercel configuration are separate outstanding items. Do not infer external review approval or live build distribution from an upload.

---

# Study TestFlight version update — October 19, 2026

Owner confirms current TestFlight is 1.4 (14), not an App Store release. /study and homepage now promote PDF/photo-to-quiz AI import alongside user-created CSV import; TestFlight CTA restored. Version confirmation alone is not independent verification of every prior target-design control. Detailed eligibility/quota/privacy checks remain open. The /study/current-beta route is explicitly a historical 1.3 (13) reference, not the current version. Legal drafts explicitly flag their old audit basis for reconciliation.

---

# Latest approved Study direction — October 19, 2026

New handoff is TARGET behavior, not release evidence. Supersedes older proposed redesigns, not TestFlight 1.3 (13) facts. /study is a noindex next-release draft; /study/current-beta preserves the current reference and beta link. /study/claude-key is a sourced draft; exact in-app key entry/deletion steps need verification. Current-beta legal drafts link to the new design without claiming it shipped.

Target: free local tools and on-device voice; no BIAS account or iCloud library sync. Eligible AI from 13 where permitted with regional age/parental-permission conditions, Declared Age Range and full local fallback. Sample: 5 successful explanations and 1 successful import once, no reset/enrollment/payment method, failures excluded. Pro AI: $3.99/month, up to 2,000 explanations and 20 imports monthly, no separate Voice product or 14-day subscription trial. Claude-only BYOK in Keychain, direct requests separately billed by Anthropic. Other providers and cloud voice removed.

BIAS content non-retention is distinct from retained pseudonymous integrity, sample, entitlement, quota, rate-limit and safety records and Anthropic retention. Final metadata retention criteria and opt-in report retention/deletion terms need completion.

Publication gates: released version/build; tested age eligibility; removal of Gemini/OpenAI/Kimi/cloud voice; server-enforced limits; App Attest and DeviceCheck; Claude-only Keychain BYOK; reverified Cloudflare/Anthropic production settings; final report retention/deletion. Confirm exact monthly reset semantics and existing Pro/Voice/BYOK migration before final help copy. Model selection is internal: cheapest approved Claude model per task, validated changes, stronger models only for defined failures.

---

# Verified-current-state handoff — supersedes earlier proposed Study copy

Owner supplied: current TestFlight 1.3 (13), tag bias-study-testflight-1.3.13, commit b5dc5b0e. Age-sensitive redesign is not implemented. Seven uncommitted privacy-hardening changes are not in TestFlight. No new build/deployment has been independently verified by this website task.

Website drafts now describe the current release and explicitly flag unresolved youth access. No Declared Age Range, local-only speech, AI reporting, BYOK retirement, or customer migration is advertised as shipped. No unsupported Pro-only history/analytics claim remains.

Allowances: 3 imports per installation/data store, no reset; 20 explanations per calendar month, reset on next usage check in a different month; first sample quiz excluded; Pro/BYOK do not increment counters. UserDefaults counters stay local. No promise of durable lifetime enforcement.

Pro currently removes app AI limits and includes bundled voice, subject to provider limits/availability/abuse controls. Monthly product identifiers do not prove configured storefront offers. Obtain actual App Store price, duration, trial, availability, and approval evidence before publication. Pro/Voice/BYOK migration remains undecided.

Previously audited proxy does not intentionally retain content; recheck deployment before publication. Local app hardening is not a released no-logging guarantee. No AI reports exist; do not invent report retention. Website support/email retention still needs confirmation. Website draft price and policy updates remain undeployed.

Historical notes below are superseded where inconsistent.

---

# Current handoff status — October 19, 2026

The latest Study handoff explicitly assumes implementation/testing/deployment. It is a target specification, not independent evidence of release. The local marketing, terms, purchases, privacy and privacy choices now describe that target. Do not publish until the matching version/build is identified and verified.

Target: local features for everyone; eligible online AI from 13 subject to regional minimums; Apple Declared Age Range; Anthropic through Cloudflare; on-device speech only; no BYOK; no Gemini; no iCloud library sync. Personal API keys and the separate AI Voice subscription are retired.

Open publication items: actual version/build, Study Pro App Store price and billing period, reset period for 3 free AI imports, distinction between free history and Pro history/analytics, transition for existing subscribers, retention criteria for usage metadata and voluntary AI reports/support messages, remaining website retention settings, separate Writer/Script validation. Do not present 30 days as an unconditional maximum for Anthropic safety/legal exceptions.

The Northwest address is to be labeled Business mailing address, not operating location.

Everything below is the earlier audit trail; conflicting Study descriptions are superseded by this handoff and must not be copied into public content.

---

# App Review website readiness — October 19, 2026

Status: local review drafts, not approved legal text or submission-ready URLs. No deployment or App Store Connect changes made. The legal routes use noindex and display a draft banner. Do not deploy these drafts over the current public policies.

## URLs to use after finalization and HTTPS deployment

- Privacy Policy: https://bias.pub/privacy (App Store Connect privacy field and accessible in each app)
- Terms of Use: https://bias.pub/terms (app and App Store subscription metadata)
- Software license: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/ (Apple Standard EULA, provided no custom EULA is configured)
- License explanation: https://bias.pub/eula
- Support URL: https://bias.pub/support
- Purchase help: https://bias.pub/subscriptions
- Optional Privacy Choices URL: https://bias.pub/privacy-choices
- General contact: https://bias.pub/contact

Apple does not require separate cookie, refund, and account-deletion webpages for every app. Website pages alone do not satisfy app behavior requirements. Shared policies are usable only if they accurately distinguish the apps' practices.

## Confirmed owner instructions

Writer base: 14-day trial then $2.99 once; optional Writer Pro $29.99/year. Study: free quizzes from PDFs/images/CSV, small free Gemini allowance, continued bundled Gemini access $5.99/month, or a user's own key for Gemini/OpenAI/Kimi/Claude. Script coming soon. Solo retired.

## Required checks before submission

- Verify each shipping build's complete data inventory and App Store privacy labels, including third-party SDKs and online AI. No blanket “Data Not Collected” conclusion has been made.
- Confirm AI request contents per feature, deployment routing, cloud hosts, logging and retention, provider training settings, API-key storage and deletion, accounts, analytics and diagnostics. Source read is evidence of available code paths, not proof of shipped behavior.
- Verify provider safeguards and equivalent protection; finalize retention/deletion criteria and consent withdrawal. Confirm intended age group and available countries.
- Study must clearly identify AI recipients and data shared, obtain explicit permission before sharing personal data, and support withdrawal. A policy link is insufficient (5.1.2(i)). Verify all bundled and personal-key paths, including import, explanation and speech.
- Google Gemini API terms distinguish paid and unpaid processing; the user's free allowance is not proof the API project is unpaid. Verify project billing. Current terms restrict API clients directed toward or likely accessed by under-18s and require paid services for EEA/UK/Switzerland clients. Assess the exact Google service/agreement against Study's audience before publication.
- If any app supports account creation, provide account deletion inside the app. An email-only deletion page is not a substitute. If none does, explain local/iCloud data control accurately instead.
- Every subscription purchase screen needs name, duration, benefits, full localized renewal price, restore mechanism, Terms and Privacy links. Verify Pro features, AI quotas, trial mechanism, end-of-trial behavior, existing subscribers' entitlements, and what happens after cancellation. Do not describe the base one-time Writer purchase as auto-renewable.
- Verify App Store Connect EULA settings. Use Apple's standard EULA if no custom license is needed; do not paste the supplemental website terms into the custom EULA field.
- Verify Restore Purchases and Manage Subscriptions in the actual builds. Keep support email functional. Configure Resend before relying on the website form (support email remains available).
- Complete relevant permission-purpose strings, privacy manifests/required-reason APIs and third-party SDK declarations; these are app work, not fixed by this website.
- Finalize effective dates, remove draft banners/noindex only after facts are verified, update sitemap, deploy and verify all public URLs without login. Check links inside each release build.
- Complete App Review notes, review access if needed, IAP metadata, and active backend services. Approval remains Apple's decision.

## Source discrepancies found

Local Study AIImportService sends up to 60,000 source characters, context and guidance, and references a bundled Claude route. AIProvider includes four providers. Local bias-study-proxy only handles Gemini and Kimi. Owner says current bundled service is Gemini. Confirm deployed versions instead of assuming these directories match production.

## Sources checked

- https://developer.apple.com/app-store/review/guidelines/ (1.5, 2.1, 3.1.2, 5.1.1, 5.1.2)
- https://developer.apple.com/app-store/subscriptions/ (subscription screen and metadata disclosures)
- https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy
- https://developer.apple.com/help/app-store-connect/manage-app-information/provide-a-custom-license-agreement/
- https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
- https://support.apple.com/en-us/118428 (cancellation)
- https://support.apple.com/en-us/118223 (refunds)
- https://ai.google.dev/gemini-api/terms (billing-dependent data use and eligibility)
