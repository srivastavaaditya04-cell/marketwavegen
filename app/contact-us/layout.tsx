import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "Contact Market Wavegen | Discuss Your B2B Campaign",
    description: "Talk to Market Wavegen about your audience, markets and goals. Email sales@marketwavegen.com or use the form.",
    alternates: { canonical: "/contact-us" },
    openGraph: { title: "Contact Market Wavegen | Discuss Your B2B Campaign", description: "Talk to Market Wavegen about your audience, markets and goals. Email sales@marketwavegen.com or use the form.", url: "/contact-us", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
