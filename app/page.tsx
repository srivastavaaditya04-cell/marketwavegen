import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Crosshair, Eye, FileText, Layers, Megaphone, PhoneCall, ShieldCheck, Target, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Accent, Band, CtaLink, FaqBand, Heading, IconTile, SURFACES, TextLink, TONES } from "@/components/site/kit";
import { MarketGlobe } from "@/components/site/market-globe";
import { CampaignForm } from "@/components/site/campaign-form";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
    "/",
    "B2B Demand Generation Partner | Market Wavegen",
    "Market Wavegen runs multichannel B2B demand generation for global marketing teams, with audience targeting, human-led qualification and clear reporting."
);

const strip = ["Human-led qualification", "Multichannel execution", "Regional delivery", "Campaign-level reporting"];

const capabilities = [
    { title: "Demand generation programs", text: "Strategy, audience planning, execution and performance management.", anchor: "demand-generation-programs", icon: Megaphone },
    { title: "Account-based marketing", text: "Campaigns built around named or tiered target accounts.", anchor: "account-based-marketing", icon: Target },
    { title: "Content syndication", text: "Your content in front of relevant professional audiences.", anchor: "content-syndication", icon: FileText },
    { title: "Multichannel campaigns", text: "Email, voice and content channels coordinated in one plan.", anchor: "multichannel-demand-generation", icon: Layers },
    { title: "Telemarketing and lead qualification", text: "Conversations that confirm interest, role and timing before handoff.", anchor: "telemarketing-and-lead-qualification", icon: PhoneCall },
    { title: "Audience intelligence and targeting", text: "Organizations, industries, functions and seniority, defined and validated.", anchor: "audience-intelligence-and-targeting", icon: Crosshair },
];

const differences = [
    { title: "Qualified by people, assisted by technology.", text: "Technology prioritizes and validates at scale. People hold the conversations that confirm interest, context and timing. Neither is asked to do the other's job.", icon: Users },
    { title: "Visible performance.", text: "Each program starts with agreed definitions and quality checks and continues with regular reporting. You see what was delivered and how it was qualified.", icon: Eye },
    { title: "Built around your audience.", text: "We start from your buyers: their industries, functions, seniority and regions. A generic database pull is not a starting point.", icon: Target },
];

const quality = [
    "Agree the audience, the qualification criteria and the measures that matter.",
    "Validate the data before outreach begins.",
    "Qualify responses through conversation, not assumption.",
    "Report on what happened and review it with you.",
];

const faq = [
    { question: "How is Market Wavegen different from a traditional lead generation provider?", answer: "We plan the audience, run several channels and qualify responses through conversation before handoff. Reporting shows how each contact was reached and qualified, not only how many were delivered." },
    { question: "What role do people play when technology is involved?", answer: "Technology supports validation and prioritization. People hold the qualification conversations and review outcomes where judgement matters." },
    { question: "Does Market Wavegen replace internal marketing or sales teams?", answer: "No. We extend your team's capacity and hand over conversations with context. Strategy and sales ownership stay with you." },
    { question: "How do you handle data privacy across regions?", answer: "We map regional requirements before a campaign launches. We do not provide legal advice; your counsel should review requirements specific to your business." },
    { question: "How is AI used?", answer: "AI assists with validation and qualification support. We describe what each tool does, and we do not claim capabilities we have not confirmed. See Technology and Trust and Compliance." },
];

export default function Home() {
    return (
        <main className="w-full bg-page text-ink overflow-hidden antialiased">
            {/* 1. Hero */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 glow-hero [mask-image:linear-gradient(to_bottom,black_65%,transparent)] pointer-events-none" />
                <BackgroundBeams />
                <Container className="relative z-10 pt-32 md:pt-48 pb-14 md:pb-20">
                    <p className="text-base md:text-lg font-semibold text-brand-cyan mb-5">Global Demand Generation. Built for Growth.</p>
                    <h1 className="max-w-6xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] text-balance mb-8">
                        B2B demand generation, <Accent>qualified by people</Accent> and measured in the open.
                    </h1>
                    <p className="max-w-3xl text-lg md:text-xl text-ink/75 leading-relaxed border-l-4 border-[#efef39] pl-5">
                        Market Wavegen plans and runs multichannel demand programs for B2B marketing teams globally. We combine audience intelligence, human-led qualification and transparent reporting, so you know who was reached, what was said and what it produced.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-10">
                        <CtaLink href={CONTACT_PATH}>Discuss Your Campaign</CtaLink>
                        <CtaLink href="/our-services" variant="secondary">Explore Our Capabilities</CtaLink>
                    </div>
                    <ul className="mt-14 md:mt-20 pt-6 border-t border-ink/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3 font-semibold text-ink/85">
                        {strip.map((s, i) => (
                            <li key={s} className="flex items-center gap-3">
                                <BadgeCheck className={cn("w-5 h-5 shrink-0", i % 2 ? "text-brand-yellow" : "text-brand-cyan")} aria-hidden /> {s}
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            {/* 2. Core value proposition */}
            <Band glow="split">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>Demand generation that <Accent tone="warm">stands up to scrutiny.</Accent></Heading>
                    <div className="space-y-5 text-lg text-ink/75 leading-relaxed">
                        <p>Marketing leaders are asked to show more than activity. They need the right accounts reached, conversations that mean something, and reporting that sales and finance will accept.</p>
                        <p>Market Wavegen works as an extension of your team. You set the objective: reach into a new market, engagement with named accounts, or qualified conversations for sales. We design the audience, run the channels, qualify the response and report on it plainly.</p>
                    </div>
                </div>
            </Band>

            {/* 3. Capabilities */}
            <Band glow="wash">
                <Heading className="mb-10 md:mb-14">What we run for <Accent>B2B marketing teams.</Accent></Heading>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {capabilities.map((c, i) => (
                        <li key={c.anchor}>
                            <Link href={`/our-services#${c.anchor}`} className={cn("group flex flex-col h-full rounded-[2rem] border p-8 transition-colors", SURFACES[TONES[(i + Math.floor(i / 3)) % 3]])}>
                                <IconTile icon={c.icon} tone={TONES[(i + Math.floor(i / 3)) % 3]} className="mb-8" />
                                <h3 className="flex items-start justify-between gap-4 text-xl font-bold mb-3 group-hover:text-brand-cyan transition-colors">
                                    {c.title}
                                    <ArrowUpRight className="w-5 h-5 mt-1 shrink-0 text-ink/40 group-hover:text-brand-cyan" aria-hidden />
                                </h3>
                                <p className="text-ink/70 leading-relaxed">{c.text}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-10"><TextLink href="/our-services">View all services</TextLink></div>
            </Band>

            {/* 4. How we are different */}
            <Band glow="split">
                <Heading className="mb-10 md:mb-14">Three things we <Accent tone="warm">hold ourselves to.</Accent></Heading>
                <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
                    {differences.map((d, i) => (
                        <div key={d.title}>
                            <IconTile icon={d.icon} tone={TONES[i]} className="mb-7" />
                            <h3 className="text-xl md:text-2xl font-bold leading-snug mb-4">{d.title}</h3>
                            <p className="text-ink/70 text-lg leading-relaxed">{d.text}</p>
                        </div>
                    ))}
                </div>
            </Band>

            {/* 5. Technology and intelligence: ConvrsAI first, IntentPulse as a preview, then Mantech Mark */}
            <Band glow="cyan">
                <Heading className="mb-8">Technology that supports the work. <Accent tone="cool">People stay accountable for it.</Accent></Heading>
                <p className="max-w-3xl text-lg text-ink/75 leading-relaxed mb-10 md:mb-14">
                    Mantech Mark, our signal intelligence platform, supports validation and prioritization. ConvrsAI supports validation and AI-assisted email and voice qualification. Both operate inside processes that people supervise.
                </p>
                <div className="grid lg:grid-cols-5 gap-5">
                    <div className="lg:col-span-3 lg:row-span-2 flex flex-col justify-end relative overflow-hidden min-h-80 lg:min-h-[26rem] rounded-[2.5rem] p-8 md:p-12 text-white bg-gradient-to-br from-[#33b5ff] via-[#0158e6] to-[#012a75] shadow-[0_30px_80px_-30px_rgba(1,88,230,0.8)]">
                        <Image src="/images/about/human.png" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top opacity-60 mix-blend-screen" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#012a75] via-[#012a75]/50 to-transparent" />
                        <h3 className="relative text-4xl md:text-6xl font-bold mb-4">ConvrsAI</h3>
                        <p className="relative text-lg md:text-xl leading-relaxed text-white/90 max-w-xl">Supports validation and AI-assisted qualification by email and voice.</p>
                    </div>
                    <div className={cn("lg:col-span-2 flex flex-col justify-end rounded-[2rem] border p-8", SURFACES.yellow)}>
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <h3 className="text-2xl md:text-3xl font-bold">IntentPulse</h3>
                            <span className="rounded-full bg-[#efef39] text-black text-sm font-semibold px-3 py-0.5">Preview</span>
                        </div>
                        <p className="text-lg text-ink/70">Prospect Engagement Intelligence.</p>
                    </div>
                    <div className={cn("lg:col-span-2 flex flex-col justify-end rounded-[2rem] border p-8", SURFACES.cyan)}>
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">Mantech Mark</h3>
                        <p className="text-lg text-ink/70">Our signal intelligence platform. Supports validation and prioritization.</p>
                    </div>
                </div>
                <div className="mt-10"><TextLink href="/technology">Explore our technology</TextLink></div>
            </Band>

            {/* 6. Global execution */}
            <Band glow="wash">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
                    <MarketGlobe className="max-w-[34rem] mx-auto" />
                    <div>
                    <Heading className="mb-8">Campaigns that <Accent tone="cool">travel across markets.</Accent></Heading>
                    <p className="text-lg text-ink/75 leading-relaxed">We run programs across regions and adapt language, tone and timing to each market. Regional data and outreach requirements are mapped before a campaign launches, not after.</p>
                    </div>
                </div>
            </Band>

            {/* 7. Quality and performance approach */}
            <Band glow="split">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
                    <div>
                        <Heading className="mb-8">Quality is defined <Accent tone="warm">before the campaign starts.</Accent></Heading>
                        <TextLink href="/how-we-work">See how we work</TextLink>
                    </div>
                    <ol className="space-y-4">
                        {quality.map((q, i) => (
                            <li key={q} className={cn("flex items-center gap-6 rounded-2xl border p-5 md:p-6 text-lg", SURFACES[TONES[i % 3]])}>
                                <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl bg-[#efef39] text-black text-xl font-bold tabular-nums shadow-[0_0_30px_rgba(239,239,57,0.3)]">{i + 1}</span>
                                <span className="text-ink/85">{q}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </Band>

            {/* 8. Proof points. The document's third card, a sample campaign report, waits until that report exists. */}
            <Band glow="cyan">
                <Heading className="mb-10">Evidence <Accent>you can inspect.</Accent></Heading>
                <div className="grid md:grid-cols-2 gap-5">
                    {[
                        { title: "How we qualify", href: "/how-we-work", label: "How We Work", icon: BadgeCheck, tone: "yellow" as const },
                        { title: "Data and compliance practices", href: "/trust-and-compliance", label: "Trust and Compliance", icon: ShieldCheck, tone: "blue" as const },
                    ].map((c) => (
                        <Link key={c.href} href={c.href} className={cn("group rounded-[2rem] border p-8 md:p-10 transition-colors", SURFACES[c.tone])}>
                            <IconTile icon={c.icon} tone={c.tone} className="mb-8" />
                            <h3 className="text-2xl md:text-3xl font-bold mb-6">{c.title}</h3>
                            <span className="inline-flex items-center gap-2 font-semibold text-brand-cyan">{c.label} <ArrowUpRight className="w-4 h-4" aria-hidden /></span>
                        </Link>
                    ))}
                </div>
            </Band>

            {/* 9. Client trust and credibility */}
            <Band glow="split">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>Handled <Accent tone="duo">with care.</Accent></Heading>
                    <div className="space-y-6 text-lg text-ink/75 leading-relaxed">
                        <p>Buyer data is handled under documented security and privacy processes. Policies are listed on our Trust and Compliance page.</p>
                        <TextLink href="/trust-and-compliance">Trust and Compliance</TextLink>
                    </div>
                </div>
            </Band>

            {/* 10. FAQ */}
            <FaqBand items={faq} />

            {/* 11. Final conversion section */}
            <Band glow="wash" id="discuss">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
                    <div>
                        <Heading className="mb-6">Tell us what the campaign <Accent tone="warm">needs to achieve.</Accent></Heading>
                        <p className="text-lg text-ink/75 leading-relaxed">Share your audience, markets and objectives. We will come back with a view on how we would approach it, including channels, qualification and reporting.</p>
                    </div>
                    <CampaignForm source="Home - Discuss Your Campaign" />
                </div>
            </Band>
        </main>
    );
}
