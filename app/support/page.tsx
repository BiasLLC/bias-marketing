import type { Metadata } from "next";
import { WriterCompatibility } from "@/components/WriterCompatibility";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with BIAS Writer, BIAS Script, and other BIAS apps.",
};

export default function SupportPage() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <section className="pt-24 pb-24 stagger">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Support</h1>
        <p className="text-lg text-[var(--bias-gray)] leading-relaxed max-w-2xl mb-8">Need help? Have feedback? We&rsquo;d love to hear from you.</p>
        <div className="mb-10"><WriterCompatibility /></div>
        <div className="space-y-6 max-w-2xl">
          <div><h2 className="text-lg font-semibold mb-2">Purchases and privacy</h2><p className="text-[var(--bias-gray)]"><a href="/subscriptions" className="underline">Purchases, cancellation, and refunds</a> · <a href="/privacy-choices" className="underline">Privacy and data requests</a> · <a href="/terms" className="underline">Terms of Use</a> · <a href="/eula" className="underline">App license</a></p></div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Email</h2>
            <p className="text-[var(--bias-gray)]"><a href="mailto:support@bias.pub" className="text-[var(--bias-accent)] hover:underline">support@bias.pub</a></p>
            <p className="text-sm text-[var(--bias-gray)]/80 mt-1">Include the app name, app version, device, and a description of the problem. Please do not send passwords or private documents.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">User Manuals</h2>
            <p className="text-[var(--bias-gray)]"><a href="https://help.bias.pub" target="_blank" rel="noopener noreferrer" className="text-[var(--bias-accent)] hover:underline">help.bias.pub</a></p>
            <p className="text-sm text-[var(--bias-gray)]/80 mt-1"><a href="https://help.bias.pub/writer" className="underline">Writer &amp; Writer Pro</a> · <a href="https://help.bias.pub/study" className="underline">Study beta</a> · <a href="https://help.bias.pub/script" className="underline">Script preview</a></p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">General inquiries</h2>
            <p className="text-[var(--bias-gray)]"><a href="mailto:info@bias.pub" className="text-[var(--bias-accent)] hover:underline">info@bias.pub</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}
