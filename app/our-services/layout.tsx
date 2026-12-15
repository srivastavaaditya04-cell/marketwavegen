import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "B2B Demand Generation Services | Market Wavegen",
    description: "Demand generation, ABM, content syndication, multichannel outreach, tele-qualification and sales-ready delivery for B2B marketing teams across regions.",
    alternates: { canonical: "/our-services" },
    openGraph: { title: "B2B Demand Generation Services | Market Wavegen", description: "Demand generation, ABM, content syndication, multichannel outreach, tele-qualification and sales-ready delivery for B2B marketing teams across regions.", url: "/our-services", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
