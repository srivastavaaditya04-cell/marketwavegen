import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "Do Not Sell My Information | Market Wavegen",
    description: "How to opt out of the sale or sharing of your personal information with Market Wavegen.",
    alternates: { canonical: "/do-not-sell-my-information" },
    openGraph: { title: "Do Not Sell My Information | Market Wavegen", description: "How to opt out of the sale or sharing of your personal information with Market Wavegen.", url: "/do-not-sell-my-information", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
