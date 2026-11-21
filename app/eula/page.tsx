import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: 'App License (EULA)', robots: { index: true, follow: true } };
export default function Page() { return <LegalPage title='App License (EULA)'>
    <h2>Apple Standard EULA</h2>
    <p>Apple applies its Standard End User License Agreement when no custom EULA has been supplied for an App Store app. The license associated with your download governs your use of the software.</p>
    <p><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Read Apple&apos;s full Standard End User License Agreement →</a></p>
    <p>This page links to the license; it is not a replacement or a modified version of Apple&apos;s agreement.</p>
    <h2>BIAS services and privacy</h2>
    <p>Our <a href="/terms">Terms of Use</a> describe BIAS services, content ownership, and purchases. Our <a href="/privacy">Privacy Policy</a> describes data handling. Purchase and subscription help is available <a href="/subscriptions">here</a>.</p>
    <h2>Developer support</h2>
    <p>BIAS LLC provides support for BIAS apps. Contact <a href="mailto:support@bias.pub">support@bias.pub</a> or write to BIAS LLC at its business mailing address: 2800 E Enterprise Ave Ste 333, Appleton, WI 54913, United States.</p>
  </LegalPage>; }
