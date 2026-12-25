import Link from "next/link";
import { ArrowRight, Eye, PhoneCall } from "lucide-react";
import { Accent, Band, CtaLink, Heading } from "@/components/site/kit";
import { GrowBar, Reveal } from "@/components/site/motion";
import { cn } from "@/lib/utils";

// Text copied from the "Homepage: products" and "Homepage: proof" designs in "2412 suggestion.docx".
// Names as decided: ConvrsAI, and IntentPulse for the design's "Click Tracker" (a working name).
// Left out until Sir confirms: the "Talk to the AI agent" and "See a sample report" buttons. The whole card links to the product page.
const products = [
    {
        name: "ConvrsAI", href: "/convrs-ai", icon: PhoneCall, card: "bg-black border-white/15 hover:border-[#efef39]/70", title: "text-[#efef39]", small: "text-white/65",
        text: "Checks every lead by research, email and an AI voice call, before your sales team spends time on it.",
        detail: "Your team gets the call summary, the interest level and any objections.",
    },
    {
        name: "IntentPulse", href: "/intentpulse", icon: Eye, card: "bg-[#0158e6] border-[#0158e6] hover:border-white/70", title: "text-white", small: "text-white/85",
        text: "Shows who clicked your campaign email and what they did on the landing page.",
        detail: "Scroll depth, clicks, time on page and a Hot, Warm or Cold score.",
    },
];

export function HomeProducts() {
    return (
        <Band glow="cyan" id="products">
            <Heading caps={false} className="mb-6 [&_h2]:md:text-5xl">Three tools behind <Accent>every campaign</Accent></Heading>
            <Reveal><p className="max-w-2xl text-lg md:text-xl text-ink/65 leading-relaxed mb-10 md:mb-14">Use them as part of a Market Wavegen programme, from finding the account to handing over the lead.</p></Reveal>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {products.map((p, i) => (
                    <Reveal key={p.name} delay={i * 0.12} className="h-full">
                        <Link href={p.href} className={cn("group relative overflow-hidden flex flex-col h-full rounded-[32px] md:rounded-[40px] border p-7 md:p-10 lg:p-12 text-white transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#33b5ff]", p.card)}>
                            <span aria-hidden className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#33b5ff]/25 blur-3xl" />
                            <span aria-hidden className="relative flex items-center justify-between mb-8 md:mb-10">
                                <span className="relative inline-flex p-4 rounded-2xl border border-white/20 bg-white/10"><p.icon className={cn("w-8 h-8", i ? "a-look" : "a-nudge")} strokeWidth={1.5} /></span>
                                <span className="flex items-end gap-1.5 h-12">
                                    {[45, 80, 60, 100, 70, 50, 85].map((h, k) => <i key={k} style={{ height: `${h}%`, animationDelay: `${-k * 0.17}s` }} className={cn("w-1.5 rounded-full a-bar", i ? "bg-white/60" : "bg-[#efef39]/80")} />)}
                                </span>
                            </span>
                            <h3 className={cn("relative text-3xl md:text-4xl font-bold tracking-tight mb-4", p.title)}>{p.name}</h3>
                            <p className="relative text-lg md:text-xl leading-relaxed mb-5">{p.text}</p>
                            <p className={cn("relative text-base md:text-lg leading-relaxed mb-8", p.small)}>{p.detail}</p>
                            <span aria-hidden className={cn("relative mt-auto w-14 h-14 rounded-full flex items-center justify-center", i ? "bg-white text-[#0158e6]" : "bg-[#0158e6] text-white")}><ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" /></span>
                        </Link>
                    </Reveal>
                ))}
            </div>
            <Reveal className="mt-10 md:mt-14 pt-8 md:pt-10 border-t border-[#33b5ff]/60">
                <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] gap-3 md:gap-10 items-baseline">
                    <h3 className="text-2xl md:text-3xl font-bold">Mantech Mark™</h3>
                    <p className="text-lg text-ink/70 leading-relaxed">Reads 32 million buyer signals a day to find companies that are researching, comparing or close to renewal. It decides who we contact, and when.</p>
                </div>
            </Reveal>
        </Band>
    );
}

// Figures as published in the IBM case study.
const results = [
    { label: "Opened the email", value: 29, bar: "bg-[#33b5ff]" },
    { label: "Clicked through", value: 17, bar: "bg-[#0158e6]" },
    { label: "Leads that moved to mid-funnel", value: 27, bar: "bg-ink" },
];
const companies = [
    ["IBM", "how-ibm-accelerated-data-engagement-across-u-s-markets-with-market-wavegen"],
    ["Adobe", "how-adobe-enhanced-renewal-strategies-with-market-wavegen"],
    ["Veeam", "how-veeam-boosted-campaign-performance-with-market-wavegens-delivery-precision"],
    ["Freshworks", "how-freshworks-strengthened-african-market-operations-with-market-wavegen"],
    ["Cvent", "how-cvent-drove-sydney-event-registrations-with-market-wavegen"],
    ["Saviynt", "how-saviynt-expanded-apac-pipeline-with-ai-led-competitive-targeting-from-market-wavegen"],
    ["A10 Networks", "how-a10-networks-strengthened-renewal-targeting-with-market-wavegen"],
];

export function HomeProof() {
    return (
        <Band glow="split">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-14 md:mb-20">
                <div>
                    <Heading caps={false} className="mb-6 [&_h2]:md:text-5xl">IBM: 876 qualified leads <Accent tone="cool">in 6 weeks</Accent></Heading>
                    <Reveal>
                        <p className="text-lg md:text-xl text-ink/65 leading-relaxed mb-8 max-w-xl">A two-step campaign to data and IT decision-makers across the United States.</p>
                        <CtaLink href={`/blogs/${companies[0][1]}`}>Read the case study</CtaLink>
                    </Reveal>
                </div>
                <Reveal from="scale" delay={0.1}>
                    <dl className="glass rounded-[32px] md:rounded-[40px] p-7 md:p-10 space-y-8">
                        {results.map((r, i) => (
                            <div key={r.label}>
                                <div className="flex justify-between gap-4 mb-3 text-lg md:text-xl font-bold"><dt>{r.label}</dt><dd>{r.value}%</dd></div>
                                <div className="h-4 rounded-full bg-ink/10 overflow-hidden"><GrowBar value={r.value} delay={0.2 + i * 0.15} className={r.bar} /></div>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>
            <Reveal className="mb-14 md:mb-20">
                <h3 className="text-xl md:text-2xl font-bold mb-6">Companies we have run campaigns for</h3>
                <ul className="flex flex-wrap xl:justify-between gap-x-9 gap-y-4">
                    {companies.map(([name, slug]) => <li key={name}><Link href={`/blogs/${slug}`} className="text-2xl md:text-3xl font-bold text-ink/70 hover:text-brand-cyan transition-colors">{name}</Link></li>)}
                </ul>
            </Reveal>
            <Reveal>
                <div className="rounded-[32px] md:rounded-[40px] bg-black border border-white/15 text-white p-7 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-3">See what we would find for you</h2>
                        <p className="text-lg text-white/70">Tell us who you sell to. We will send sample target data.</p>
                    </div>
                    <CtaLink href="#discuss" className="shrink-0">Request sample data</CtaLink>
                </div>
            </Reveal>
        </Band>
    );
}
