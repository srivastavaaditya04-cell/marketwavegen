import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

/** Title, description, canonical and link preview for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
    };
}
