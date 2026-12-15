import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "About Market Wavegen | Global B2B Demand Generation",
    description: "Market Wavegen is a B2B demand generation company combining audience intelligence, human-led qualification and clear reporting for marketing teams worldwide.",
    alternates: { canonical: "/about" },
    openGraph: { title: "About Market Wavegen | Global B2B Demand Generation", description: "Market Wavegen is a B2B demand generation company combining audience intelligence, human-led qualification and clear reporting for marketing teams worldwide.", url: "/about", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
