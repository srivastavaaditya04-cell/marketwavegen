// Shared SEO settings. One place for the site address and brand name.
export const SITE_URL = "https://www.marketwavegen.com";
export const SITE_NAME = "Market Wavegen";

// Default link-preview image (app/opengraph-image.tsx). Pages that set their own
// openGraph must list it again, because a page's openGraph replaces the parent's.
export const DEFAULT_OG_IMAGE = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Market Wavegen: B2B demand generation",
};

// Organization structured data (schema.org). Only facts already shown in the site footer.
// Phone is left out on purpose: the site currently shows two different US numbers
// (footer +1 717-973-8159, contact page +1 786-401-3723). Add it once the owner confirms which is correct.
export const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: "sales@marketwavegen.com",
    address: {
        "@type": "PostalAddress",
        streetAddress: "Office No. 1-BB, Cerebrum IT Park, Kalyani Nagar",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        postalCode: "411014",
        addressCountry: "IN",
    },
};
