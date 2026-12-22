import Link from "next/link";
import { ArrowUpRight, Cookie, FileText, Lock, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Band, Closing, Heading, PageHero, PageShell, ZigZag } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { GlobePanel, HubPanel, LiveIcon } from "@/components/site/visuals";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/trust-and-compliance",
    "Trust, Data Practices and Compliance | Market Wavegen",
    "Market Wavegen's data handling practices and responsible AI approach for global B2B campaigns."
);

// Not shown until confirmed (see the content document, Page 7): the certificate list, and the statements
// on detail validation, consent records and opt-out requests.
const policies = [
    { name: "Privacy Policy", icon: Lock, href: "/privacy-policy" },
    { name: "Cookie Policy", icon: Cookie, href: "/cookie-policy" },
    { name: "Terms and Conditions", icon: FileText, href: "/terms-and-conditions" },
    { name: "Do Not Sell My Info", icon: ShieldCheck, href: "/do-not-sell-my-information" },
];

export default function TrustPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Data handled with care and<br /><Accent>explained plainly.</Accent></>}
                lead="Marketing leaders and procurement teams ask how buyer data is sourced, protected and used."
                body="This page answers that directly."
            />

            <Container className="flex flex-col gap-20 md:gap-32 pb-12 md:pb-20">
                <ZigZag index={0} visual={<GlobePanel labels={["Sourced", "Protected", "Used"]} />}>
                    <h2 className="text-3xl md:text-5xl font-bold text-ink">Data <Accent tone="warm">practices</Accent></h2>
                    <p className="text-lg md:text-xl text-ink/70 leading-relaxed">Regional requirements are mapped before a campaign launches. We do not provide legal advice, and clients should confirm requirements for their own business with counsel.</p>
                </ZigZag>
                <ZigZag index={1} visual={<HubPanel icon={Users} labels={["Validation", "Qualification", "Review"]} />}>
                    <h2 className="text-3xl md:text-5xl font-bold text-ink">Responsible <Accent tone="cool">AI</Accent></h2>
                    <p className="text-lg md:text-xl text-ink/70 leading-relaxed">
                        AI supports validation and qualification. People review outcomes and handle judgement calls. We explain what each tool does when asked, in writing. See{" "}
                        <Link href="/technology" className="text-brand-cyan underline underline-offset-4">Technology</Link>.
                    </p>
                </ZigZag>
            </Container>

            <Band glow="cyan">
                <Heading className="mb-12 md:mb-16"><Accent tone="duo">Policies</Accent></Heading>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {policies.map((p, i) => (
                        <li key={p.href}>
                            <Reveal delay={i * 0.08} className="h-full">
                                <Link href={p.href} className="group glass flex flex-col h-full rounded-[32px] p-8 transition-all duration-500">
                                    <span className="flex justify-between items-start mb-12">
                                        <LiveIcon icon={p.icon} tone={i % 2 ? "yellow" : "cyan"} move={i % 2 ? "ring" : "beat"} delay={i * 0.5} />
                                        <ArrowUpRight className="w-6 h-6 text-ink/40 group-hover:text-brand-cyan transition-colors" aria-hidden />
                                    </span>
                                    <span className="mt-auto text-xl font-bold">{p.name}</span>
                                </Link>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </Band>

            <Closing heading="Have a procurement or security question?" body="Send it to the team. We will respond with the relevant documents." button="Talk to Our Team" />
        </PageShell>
    );
}
