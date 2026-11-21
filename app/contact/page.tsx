import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact", description: "Get in touch with BIAS." };
export default function ContactPage() {
  return <div className="max-w-2xl mx-auto px-6 py-16 sm:py-24">
    <h1 className="text-4xl font-semibold tracking-tight mb-4">Contact BIAS</h1>
    <p className="text-[var(--bias-gray)] mb-8">Have a question or something to share? Send us a message.</p>
    <ContactForm />
  </div>;
}
