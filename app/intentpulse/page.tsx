import { Container } from "@/components/ui/container";
import { Accent, Band, Heading, PageShell } from "@/components/site/kit";
import { Heatmap } from "@/components/site/heatmap";
import { Reveal } from "@/components/site/motion";
import { pageMetadata } from "@/lib/page-metadata";

// Text copied from the two "Click Tracker page" designs in "2412 suggestion.docx". "Click Tracker" was a working name; the product is IntentPulse.
// Left out until Sir sends one: the "See a sample report" button.
export const metadata = pageMetadata(
    "/intentpulse",
    "IntentPulse: See what people do after they click your email | Market Wavegen",
    "Find out which parts of your landing page they read, what they clicked and who to call first."
);

const steps = [
    ["1. Add one line of code", "It goes on your landing page. WordPress works."],
    ["2. Send your campaign", "Everyone gets the same normal link."],
    ["3. Open the report", "Visits, clicks and scores appear in your dashboard."],
];
const levels = [
    ["Confirmed", "They typed their email on the page.", "bg-[#c8efd0] text-[#14532d]"],
    ["Likely", "Their email click and the visit line up in time.", "bg-[#d3e0fd] text-[#1e3a8a]"],
    ["Company only", "We know the company, not the person.", "bg-[#fde8b3] text-[#6b3f06]"],
    ["Anonymous", "Nothing to match the visit to.", "bg-[#d8dbe2] text-[#2f3645]"],
];

export default function IntentPulsePage() {
    return (
        <PageShell>
            <Container className="pb-16 md:pb-24">
                <Reveal>
                    <p className="text-xl md:text-2xl font-bold text-brand-cyan mb-5">IntentPulse</p>
                    <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-7 lg:gap-16 items-end mb-12 md:mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold leading-[1.08]">See what people do <Accent>after they click your email</Accent></h1>
                        <p className="text-lg md:text-xl text-ink/70 leading-relaxed">Find out which parts of your landing page they read, what they clicked and who to call first.</p>
                    </div>
                </Reveal>
                <Reveal from="scale" delay={0.15} className="max-w-6xl mx-auto"><Heatmap /></Reveal>
            </Container>

            <Band glow="wash" className="md:py-20">
                <Heading caps={false} className="mb-10 md:mb-14 [&_h2]:md:text-5xl">Set up once, <Accent tone="cool">then send as usual</Accent></Heading>
                <ol className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {steps.map(([t, d], i) => (
                        <li key={t}><Reveal delay={i * 0.12} className="h-full"><div className="glass glass-hover h-full rounded-[32px] p-8 transition-all duration-500">
                            <h3 className="text-xl md:text-2xl font-bold mb-3">{t}</h3><p className="text-lg text-ink/70 leading-relaxed">{d}</p>
                        </div></Reveal></li>
                    ))}
                </ol>
            </Band>

            <Band glow="split" className="md:py-20">
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-10 lg:gap-16 items-center">
                    <div>
                        <Heading caps={false} className="mb-6 [&_h2]:md:text-5xl">We tell you <Accent tone="warm">how sure we are</Accent></Heading>
                        <Reveal><p className="text-lg md:text-xl text-ink/65 leading-relaxed">Every visit gets one of four levels. A guess is never shown as a fact.</p></Reveal>
                    </div>
                    <Reveal delay={0.1}>
                        <dl className="glass rounded-[32px] p-3 pr-5 md:p-5 md:pr-7 space-y-2">
                            {levels.map(([k, v, c], i) => (
                                <div key={k} className="a-row border border-transparent rounded-2xl p-4 grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-3 sm:items-center" style={{ animationDelay: `${i * 1.1}s` }}>
                                    <dt><span className={`inline-block rounded-full px-4 py-1.5 font-bold ${c}`}>{k}</span></dt><dd className="text-lg text-ink/85">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>
                <Reveal className="mt-16 md:mt-20">
                    <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center rounded-[32px] md:rounded-[40px] bg-black border border-white/15 text-white p-7 md:p-14">
                        <h2 className="text-3xl md:text-5xl font-bold leading-tight">Know who to call first</h2>
                        <p className="text-lg text-white/75 leading-relaxed">Visitors are scored Hot, Warm or Cold. Reading the pricing, staying longer, clicking your main button and coming back all raise the score.</p>
                    </div>
                </Reveal>
            </Band>
        </PageShell>
    );
}
