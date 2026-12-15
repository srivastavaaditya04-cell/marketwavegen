import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "B2B Demand Generation Solutions | Market Wavegen",
    description: "How Market Wavegen combines data validation, content, localization and outreach into one B2B demand generation program across global markets.",
    alternates: { canonical: "/solutions" },
    openGraph: { title: "B2B Demand Generation Solutions | Market Wavegen", description: "How Market Wavegen combines data validation, content, localization and outreach into one B2B demand generation program across global markets.", url: "/solutions", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
