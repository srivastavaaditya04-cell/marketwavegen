import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "Coming Soon | Market Wavegen",
    description: "This page is coming soon.",
    alternates: { canonical: "/coming-soon" },
    openGraph: { title: "Coming Soon | Market Wavegen", description: "This page is coming soon.", url: "/coming-soon", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
    robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
