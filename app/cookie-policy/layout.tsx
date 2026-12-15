import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

// Page metadata lives here because page.tsx is a client component.
export const metadata: Metadata = {
    title: "Cookie Policy | Market Wavegen",
    description: "How Market Wavegen uses cookies on this website.",
    alternates: { canonical: "/cookie-policy" },
    openGraph: { title: "Cookie Policy | Market Wavegen", description: "How Market Wavegen uses cookies on this website.", url: "/cookie-policy", siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
