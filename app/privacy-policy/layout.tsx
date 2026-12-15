import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "Privacy Policy | Market Wavegen",
    description: "How Market Wavegen collects, uses and protects personal information.",
    alternates: { canonical: "/privacy-policy" },
    openGraph: { title: "Privacy Policy | Market Wavegen", description: "How Market Wavegen collects, uses and protects personal information.", url: "/privacy-policy", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
