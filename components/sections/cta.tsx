"use client";

import { usePathname } from "next/navigation";
import { Closing } from "@/components/site/kit";

/** Closing call to action for resource pages and articles. Other pages carry their own closing section. */
const RESOURCE_PATHS = ["/resources", "/blogs", "/white-papers", "/case-study"];

export function CTA() {
    const pathname = usePathname();
    if (!RESOURCE_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
    return (
        <Closing
            heading="Tell us what the campaign needs to achieve."
            body="Share your audience, markets and objectives. We will come back with a view on how we would approach it, including channels, qualification and reporting."
            button="Discuss Your Campaign"
        />
    );
}
