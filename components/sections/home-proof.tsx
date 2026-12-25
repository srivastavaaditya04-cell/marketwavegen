import Link from "next/link";
import { Accent, Band, CtaLink, Heading } from "@/components/site/kit";
import { GrowBar, Reveal } from "@/components/site/motion";

// Text copied from the "Homepage: proof" design in "2412 suggestion.docx".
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
                    <Heading className="mb-6 [&_h2]:md:text-5xl">IBM: 876 qualified leads <Accent tone="cool">in 6 weeks</Accent></Heading>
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
