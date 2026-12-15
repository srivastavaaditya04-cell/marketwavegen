import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "Terms and Conditions | Market Wavegen",
    description: "The terms that apply to using the Market Wavegen website.",
    alternates: { canonical: "/terms-and-conditions" },
    openGraph: { title: "Terms and Conditions | Market Wavegen", description: "The terms that apply to using the Market Wavegen website.", url: "/terms-and-conditions", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
