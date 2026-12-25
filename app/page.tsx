import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Crosshair, Eye, FileText, Layers, Megaphone, PhoneCall, Radar, ShieldCheck, Target, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Accent, Band, CtaLink, FaqBand, Heading, TextLink } from "@/components/site/kit";
import { CycleSteps, Reveal } from "@/components/site/motion";
import { AdaptPanel, BarsPanel, ChecklistPanel, ConversationPanel, HubPanel, LiveIcon, PeoplePanel, type Move } from "@/components/site/visuals";
import { MarketGlobe } from "@/components/site/market-globe";
import { CampaignForm } from "@/components/site/campaign-form";
import { AiOrchestration } from "@/components/sections/ai-orchestration";
import { AbmSystem } from "@/components/sections/abm-system";
import { FlipSignals } from "@/components/sections/flip-signals";
import { DemandCreation } from "@/components/sections/demand-creation";
import { HomeProof } from "@/components/sections/home-proof";
import { TrustedBrands } from "@/components/sections/trusted-brands";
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
    { title: "Agree the audience, the qualification criteria and the measures that matter." },
    { title: "Validate the data before outreach begins." },
    { title: "Qualify responses through conversation, not assumption." },
    { title: "Report on what happened and review it with you." },
];

// Same order as capabilities: the original site's tiled grid
const tiles = [
    "md:col-span-2 surface surface-blue", "md:row-span-2 surface surface-yellow", "glass", "glass", "glass", "md:col-span-2 surface surface-cyan",
];

const faq = [
    { question: "How is Market Wavegen different from a traditional lead generation provider?", answer: "We plan the audience, run several channels and qualify responses through conversation before handoff. Reporting shows how each contact was reached and qualified, not only how many were delivered." },
    { question: "What role do people play when technology is involved?", answer: "Technology supports validation and prioritization. People hold the qualification conversations and review outcomes where judgement matters." },
    { question: "Does Market Wavegen replace internal marketing or sales teams?", answer: "No. We extend your team's capacity and hand over conversations with context. Strategy and sales ownership stay with you." },
    { question: "How do you handle data privacy across regions?", answer: "We map regional requirements before a campaign launches. We do not provide legal advice; your counsel should review requirements specific to your business." },
    { question: "How is AI used?", answer: "AI assists with validation and qualification support. We describe what each tool does, and we do not claim capabilities we have not confirmed. See Technology and Trust and Compliance." },
];

const moves: Move[] = ["ring", "beat", "float", "float", "ring", "look"];

export default function Home() {
    return (
        <main className="w-full bg-page text-ink overflow-x-clip antialiased">
            {/* 1. Hero */}
            <section className="relative overflow-hidden min-h-screen flex flex-col justify-center">
                <div className="absolute inset-0 glow-hero [mask-image:linear-gradient(to_bottom,black_65%,transparent)] pointer-events-none" />
                <BackgroundBeams />
                <Container className="relative z-10 pt-28 md:pt-32 pb-14 md:pb-16">
                    <div className="lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8 xl:gap-12 lg:items-center">
                    <div>
                    <Reveal className="max-w-6xl">
                        <h1 className="text-4xl sm:text-5xl lg:text-[2.35rem] xl:text-5xl 2xl:text-[3.25rem] font-bold text-ink leading-[1.12] mb-6 md:mb-7">
                            B2B demand generation, <span className="accent a-shine">qualified by people</span> and measured in the open.
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="text-xl md:text-2xl font-light text-ink/90 border-l-4 border-[#efef39] pl-6 italic leading-snug">
                            Global Demand Generation.<br /> Built for Growth.
                        </p>
                        <p className="mt-6 pl-6 border-l border-ink/15 max-w-2xl text-base text-ink/70 leading-relaxed">
                            Market Wavegen plans and runs multichannel demand programs for B2B marketing teams globally. We combine audience intelligence, human-led qualification and transparent reporting, so you know who was reached, what was said and what it produced.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-8">
                            <CtaLink href={CONTACT_PATH} className="lg:max-xl:px-4 lg:max-xl:text-sm">Discuss Your Campaign</CtaLink>
                            <CtaLink href="/our-services" variant="secondary" className="lg:max-xl:px-4 lg:max-xl:text-sm">Explore Our Capabilities</CtaLink>
                        </div>
                    </Reveal>
                    </div>
                    <Reveal from="scale" delay={0.2} className="mt-10 lg:mt-0">
                        <MarketGlobe className="mx-auto max-w-[19rem] sm:max-w-[24rem] lg:max-w-[31rem]" />
                    </Reveal>
                    </div>
                    <Reveal delay={0.4}>
                        <ul className="mt-10 lg:mt-12 flex flex-wrap gap-3">
                            {strip.map((s, i) => (
                                <li key={s} className="flex items-center gap-2.5 px-4 py-2 rounded-full glass text-sm font-semibold text-ink/85">
                                    <BadgeCheck className={cn("w-4 h-4 shrink-0 a-beat", i % 2 ? "text-brand-yellow" : "text-brand-cyan")} style={{ animationDelay: `${i * 0.5}s` }} aria-hidden /> {s}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </Container>
            </section>

            {/* 2. Core value proposition */}
            <Band glow="split">
                <Heading className="mb-12 md:mb-16">Demand generation that <br className="hidden md:block" /><Accent tone="warm">stands up to scrutiny.</Accent></Heading>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <Reveal className="space-y-6">
                        <p className="text-xl md:text-2xl text-ink font-medium leading-relaxed">Marketing leaders are asked to show more than activity. They need the right accounts reached, conversations that mean something, and reporting that sales and finance will accept.</p>
                        <p className="text-lg text-ink/65 leading-relaxed border-l-2 border-[#0158e6] pl-6 md:pl-8">Market Wavegen works as an extension of your team. You set the objective: reach into a new market, engagement with named accounts, or qualified conversations for sales. We design the audience, run the channels, qualify the response and report on it plainly.</p>
                    </Reveal>
                    <Reveal from="scale" delay={0.2} className="w-full aspect-[4/3] max-w-xl mx-auto"><HubPanel labels={["Audience", "Channels", "Response", "Report"]} /></Reveal>
                </div>
            </Band>

            {/* 3. Capabilities */}
            <Band glow="wash">
                <Heading caps={false} className="mb-12 md:mb-16">What we run for <br /><Accent>B2B marketing teams.</Accent></Heading>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[minmax(270px,auto)]">
                    {capabilities.map((c, i) => (
                        <li key={c.anchor} className={tiles[i].replace(/glass|surface(-\w+)?/g, "").trim()}>
                            <Reveal delay={i * 0.08} className="h-full">
                                <Link href={`/our-services#${c.anchor}`} className={cn("group relative overflow-hidden h-full flex flex-col justify-between gap-10 border p-6 sm:p-8 rounded-[24px] md:rounded-[32px] transition-all duration-500", tiles[i].replace(/md:\S+/g, ""))}>
                                    <span className="flex justify-between items-start">
                                        <LiveIcon icon={c.icon} move={moves[i]} tone={i === 1 ? "yellow" : "cyan"} delay={i * 0.5} />
                                        <span aria-hidden className="text-4xl sm:text-5xl font-mono font-bold text-ink/10 group-hover:text-ink/60 transition-colors">0{i + 1}</span>
                                    </span>
                                    <span>
                                        <h3 className="text-xl sm:text-2xl font-bold leading-tight mb-3 text-ink">{c.title}</h3>
                                        <span className="block text-lg leading-relaxed font-light text-ink/75">{c.text}</span>
                                    </span>
                                    <ArrowUpRight aria-hidden className="absolute right-7 bottom-7 w-6 h-6 text-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            </Reveal>
                        </li>
                    ))}
                </ul>
                <div className="mt-10"><TextLink href="/our-services">View all services</TextLink></div>
            </Band>

            {/* 4. How we are different */}
            <Band glow="split">
                <Heading className="mb-12 md:mb-16">Three things we <br className="hidden md:block" /><Accent tone="warm">hold ourselves to.</Accent></Heading>
                <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {differences.map((d, i) => (
                        <Reveal key={d.title} delay={i * 0.1} className="h-full">
                            <div className="group glass glass-hover h-full p-8 md:p-10 rounded-[32px] md:rounded-[40px] transition-all duration-500">
                                <LiveIcon icon={d.icon} tone={i === 1 ? "yellow" : "cyan"} move={i === 1 ? "look" : "beat"} delay={i * 0.6} className="mb-10 p-5 rounded-3xl" />
                                <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-5">{d.title}</h3>
                                <p className="text-ink/65 text-lg leading-relaxed font-light">{d.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Band>

            {/* 5. Technology and intelligence: ConvrsAI first, then IntentPulse and Mantech Mark */}
            <Band glow="cyan">
                <Heading className="mb-8 [&_h2]:md:text-5xl">Technology that supports the work. <Accent tone="cool">People stay accountable for it.</Accent></Heading>
                <Reveal><p className="max-w-3xl text-lg md:text-xl text-ink/65 leading-relaxed mb-12 md:mb-16">
                    Mantech Mark, our signal intelligence platform, supports validation and prioritization. ConvrsAI supports validation and AI-assisted email and voice qualification. Both operate inside processes that people supervise.
                </p></Reveal>
                <Reveal className="mb-8 md:mb-10">
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">Three tools behind every campaign</h3>
                    <p className="max-w-3xl text-lg text-ink/65 leading-relaxed">Use them as part of a Market Wavegen programme, from finding the account to handing over the lead.</p>
                </Reveal>
                <Reveal>
                    <Link href="/convrs-ai" className="group grid lg:grid-cols-2 items-center gap-8 lg:gap-12 rounded-[32px] md:rounded-[40px] border panel-tech p-6 md:p-12 mb-6 md:mb-8">
                        <div>
                            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-5">Convrs<span className="text-brand-cyan">AI</span></h3>
                            <p className="text-lg md:text-2xl text-ink/80 leading-relaxed font-light">Checks every lead by research, email and an AI voice call, before your sales team spends time on it.</p>
                            <p className="mt-5 text-base md:text-lg text-ink/65 leading-relaxed">Your team gets the call summary, the interest level and any objections.</p>
                        </div>
                        <div className="aspect-[4/3]"><ConversationPanel labels={["Email", "Voice"]} /></div>
                    </Link>
                </Reveal>
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    <Reveal className="h-full"><Link href="/intentpulse" className="block group glass glass-hover h-full rounded-[32px] md:rounded-[40px] p-8 md:p-10 transition-all duration-500">
                        <LiveIcon icon={Eye} tone="yellow" move="look" className="mb-8" />
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">IntentPulse</h3>
                        <p className="text-lg text-ink/65 font-light">Shows who clicked your campaign email and what they did on the landing page.</p>
                        <p className="mt-4 text-base text-ink/65 leading-relaxed">Scroll depth, clicks, time on page and a Hot, Warm or Cold score.</p>
                    </Link></Reveal>
                    <Reveal delay={0.1} className="h-full"><div className="group glass glass-hover h-full rounded-[32px] md:rounded-[40px] p-8 md:p-10 transition-all duration-500">
                        <LiveIcon icon={Radar} move="spin" className="mb-8" />
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">Mantech Mark™</h3>
                        <p className="text-lg text-ink/65 font-light">Reads 32 million buyer signals a day to find companies that are researching, comparing or close to renewal. It decides who we contact, and when.</p>
                    </div></Reveal>
                </div>
                <div className="mt-10"><TextLink href="/technology">Explore our technology</TextLink></div>
            </Band>

            {/* Sections kept from the original home page (feedback of 23 Dec 2026) */}
            <AiOrchestration />
            <AbmSystem />
            <FlipSignals />

            {/* 6. Global execution */}
            <Band glow="wash">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
                    <Reveal from="scale" className="w-full aspect-[4/3] max-w-xl mx-auto"><AdaptPanel labels={["Language", "Tone", "Timing"]} /></Reveal>
                    <div>
                        <Heading className="mb-8 [&_h2]:md:text-5xl">Campaigns that <Accent tone="cool">travel across markets.</Accent></Heading>
                        <Reveal><p className="text-lg md:text-xl text-ink/65 leading-relaxed border-l-2 border-[#0158e6] pl-6 md:pl-8">We run programs across regions and adapt language, tone and timing to each market. Regional data and outreach requirements are mapped before a campaign launches, not after.</p></Reveal>
                    </div>
                </div>
            </Band>

            <DemandCreation />

            {/* 7. Quality and performance approach */}
            <Band glow="split" className="blueprint">
                <Heading className="mb-12 md:mb-16">Quality is defined <br className="hidden md:block" /><Accent>before the campaign starts.</Accent></Heading>
                <CycleSteps
                    steps={quality}
                    visuals={[<PeoplePanel key="0" />, <ChecklistPanel key="1" labels={["Contact", "Role", "Organization"]} />, <ConversationPanel key="2" labels={["Email", "Voice"]} />, <BarsPanel key="3" label="Report" />]}
                />
                <div className="mt-12"><TextLink href="/how-we-work">See how we work</TextLink></div>
            </Band>

            {/* 8. Proof points. The document's third card, a sample campaign report, waits until that report exists. */}
            <Band glow="cyan">
                <Heading className="mb-12 md:mb-16">Evidence <Accent>you can inspect.</Accent></Heading>
                <div className="grid md:grid-cols-2 gap-6 md:gap-10">
                    {[
                        { title: "How we qualify", href: "/how-we-work", label: "How We Work", icon: BadgeCheck, tone: "yellow" as const },
                        { title: "Data and compliance practices", href: "/trust-and-compliance", label: "Trust and Compliance", icon: ShieldCheck, tone: "cyan" as const },
                    ].map((c, i) => (
                        <Reveal key={c.href} from="scale" delay={i * 0.15} className="h-full">
                            <Link href={c.href} className="group glass flex flex-col h-full p-8 md:p-12 rounded-[32px] md:rounded-[48px] transition-all duration-500">
                                <LiveIcon icon={c.icon} tone={c.tone} move="beat" delay={i} className="mb-10 rounded-3xl" />
                                <h3 className="text-2xl md:text-4xl font-bold mb-8 tracking-tight">{c.title}</h3>
                                <span className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-cyan">{c.label} <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" aria-hidden /></span>
                            </Link>
                        </Reveal>
                    ))}
                </div>

                {/* 9. Client trust and credibility */}
                <Reveal className="mt-16 md:mt-24">
                    <div className="glass p-8 md:p-14 rounded-[32px] md:rounded-[40px] flex flex-col md:flex-row md:items-center gap-8 md:gap-14">
                        <span aria-hidden className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#efef39] to-[#33b5ff] p-0.5 shrink-0">
                            <span className="absolute inset-0 rounded-full border border-[#33b5ff] a-ring" />
                            <span className="w-full h-full rounded-full bg-page flex items-center justify-center"><ShieldCheck className="w-10 h-10 text-brand-yellow a-beat" strokeWidth={1.5} /></span>
                        </span>
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Handled <Accent tone="duo">with care.</Accent></h2>
                            <p className="text-lg md:text-xl text-ink/65 leading-relaxed font-light">Buyer data is handled under documented security and privacy processes. Policies are listed on our Trust and Compliance page.</p>
                            <TextLink href="/trust-and-compliance">Trust and Compliance</TextLink>
                        </div>
                    </div>
                </Reveal>
            </Band>

            {/* IBM result, from the document of 24 Dec 2026 */}
            <HomeProof />

            <TrustedBrands />

            {/* 10. FAQ */}
            <FaqBand items={faq} />

            {/* 11. Final conversion section */}
            <Band glow="wash" id="discuss" className="blueprint">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                    <div>
                        <Heading className="mb-8 [&_h2]:md:text-5xl">Tell us what the campaign <Accent>needs to achieve.</Accent></Heading>
                        <Reveal><p className="text-lg md:text-xl text-ink/65 leading-relaxed border-l-2 border-[#efef39] pl-6 font-light">Share your audience, markets and objectives. We will come back with a view on how we would approach it, including channels, qualification and reporting.</p></Reveal>
                    </div>
                    <Reveal delay={0.1}><CampaignForm source="Home - Discuss Your Campaign" /></Reveal>
                </div>
            </Band>
        </main>
    );
}
