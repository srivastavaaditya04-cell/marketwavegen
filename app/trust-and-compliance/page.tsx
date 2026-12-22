import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Band, Closing, Heading, PageHero, PageShell, SURFACES, TONES } from "@/components/site/kit";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
    "/trust-and-compliance",
    "Trust, Data Practices and Compliance | Market Wavegen",
    "Market Wavegen's data handling practices and responsible AI approach for global B2B campaigns."
);

// Not shown until confirmed (see the content document, Page 7): the certificate list, and the statements
// on detail validation, consent records and opt-out requests.
const policies = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Cookie Policy", href: "/cookie-policy" },
    { name: "Terms and Conditions", href: "/terms-and-conditions" },
    { name: "Do Not Sell My Info", href: "/do-not-sell-my-information" },
];

export default function TrustPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Data handled with care and <Accent>explained plainly.</Accent></>}
                subheading="Marketing leaders and procurement teams ask how buyer data is sourced, protected and used. This page answers that directly."
            />

            <Container className="pb-6 md:pb-10">
                <div className="relative h-56 md:h-80 rounded-[2.5rem] overflow-hidden border border-[#33b5ff]/30 bg-black">
                    <Image src="/images/about/proprietary.png" alt="" fill priority sizes="(min-width: 1400px) 1336px, 100vw" className="object-cover object-[50%_45%]" />
                </div>
            </Container>

            <Band glow="split">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>Data <Accent tone="warm">practices</Accent></Heading>
                    <p className="text-lg text-ink/75 leading-relaxed">Regional requirements are mapped before a campaign launches. We do not provide legal advice, and clients should confirm requirements for their own business with counsel.</p>
                </div>
            </Band>

            <Band glow="wash">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>Responsible <Accent tone="cool">AI</Accent></Heading>
                    <p className="text-lg text-ink/75 leading-relaxed">
                        AI supports validation and qualification. People review outcomes and handle judgement calls. We explain what each tool does when asked, in writing. See{" "}
                        <Link href="/technology" className="text-brand-cyan underline underline-offset-4">Technology</Link>.
                    </p>
                </div>
            </Band>

            <Band glow="cyan">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading><Accent tone="duo">Policies</Accent></Heading>
                    <ul className="grid sm:grid-cols-2 gap-4">
                        {policies.map((p, i) => (
                            <li key={p.href}>
                                <Link href={p.href} className={cn("flex items-start justify-between gap-4 h-full rounded-2xl border p-6 text-lg font-semibold transition-colors", SURFACES[TONES[i % 3]])}>{p.name} <ArrowUpRight className="w-5 h-5 mt-1 shrink-0 text-brand-cyan" aria-hidden /></Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </Band>

            <Closing heading="Have a procurement or security question?" body="Send it to the team. We will respond with the relevant documents." button="Talk to Our Team" />
        </PageShell>
    );
}
