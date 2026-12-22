import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Band, Closing, CtaLink, Heading, PageHero, PageShell, ZigZag } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { ClickPanel, ConversationPanel, FlowPanel, RadarPanel, SearchPanel } from "@/components/site/visuals";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/technology",
    "Marketing Technology: ConvrsAI and Mantech Mark | Market Wavegen",
    "The technology behind Market Wavegen programs: validation, AI-assisted qualification and campaign visibility, always supervised by people."
);

// Descriptions use the document's "Default if unconfirmed" wording until product owners confirm more.
const tools = [
    { id: "mantech-mark", name: "Mantech Mark", text: "Mantech Mark is our signal intelligence platform. It supports validation and prioritization." },
    { id: "convrsai", name: "ConvrsAI", text: "ConvrsAI supports validation and AI-assisted qualification by email and voice, inside a process that people supervise." },
    { id: "flip-signals", name: "Flip Signals", text: "Flip Signals is a related Market Wavegen brand that looks at public information to help understand the situations accounts are in." },
];

// Same order as tools
const visuals = [<RadarPanel key="0" />, <ConversationPanel key="1" labels={["Email", "Voice"]} />, <SearchPanel key="2" />];

const responsible = [
    "AI supports validation and qualification. People review outcomes and handle judgement calls.",
    "We describe what each tool does and do not claim capabilities we cannot demonstrate.",
    "If you ask how AI is used in your program, we will explain it in writing.",
];

export default function TechnologyPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Technology that supports the work.<br /><Accent>People stay accountable for it.</Accent></>}
                lead="We use technology to validate data, support qualification and make campaigns easier to see."
                body="Judgement, conversation and review stay with people."
            >
                <CtaLink href={CONTACT_PATH}>Request a Consultation</CtaLink>
            </PageHero>

            <Band glow="split">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div>
                        <Heading className="mb-8 [&_h2]:md:text-5xl">How we <Accent tone="warm">use technology</Accent></Heading>
                        <Reveal><p className="text-lg text-ink/70 leading-relaxed">Technology is useful where work is repetitive, large or time-sensitive: checking data, prioritizing accounts, supporting first-line qualification, and assembling reports. It is less useful where context matters, such as deciding whether a conversation shows genuine interest. We design each program so the right task goes to the right party.</p></Reveal>
                    </div>
                    <Reveal from="scale" delay={0.2} className="w-full aspect-[4/3] max-w-xl mx-auto"><FlowPanel labels={["Checking data", "Prioritizing accounts", "Assembling reports"]} /></Reveal>
                </div>
            </Band>

            <Container className="flex flex-col gap-20 md:gap-32 py-16 md:py-24">
                {tools.map((t, i) => (
                    <ZigZag key={t.id} index={i} id={t.id} visual={visuals[i]}>
                        <h2 className="text-3xl md:text-5xl font-bold text-ink">{t.name}</h2>
                        <p className="text-lg md:text-xl text-ink/70 leading-relaxed">{t.text}</p>
                    </ZigZag>
                ))}
                <ZigZag index={3} id="intentpulse" visual={<ClickPanel />}>
                    <div className="flex flex-wrap items-center gap-4">
                        <h2 className="text-3xl md:text-5xl font-bold text-ink">IntentPulse</h2>
                        <span className="rounded-full bg-[#efef39] text-black text-sm font-semibold px-3 py-0.5">Preview</span>
                    </div>
                    <p className="text-lg text-ink/70 leading-relaxed">We are developing a way to connect email click reporting with landing-page activity and behavioral signals. The aim is clearer insight into how campaign recipients interact, reported with a confidence level rather than as fact.</p>
                    <p className="glass rounded-2xl p-6 text-ink/80 leading-relaxed">This capability does not identify an individual or company from anonymous activity unless and until that is confirmed.</p>
                </ZigZag>
            </Container>

            <Band glow="cyan">
                <Heading className="mb-12 md:mb-16">How we <br className="hidden md:block" /><Accent tone="cool">use AI responsibly</Accent></Heading>
                <ul className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {responsible.map((r, i) => (
                        <li key={r}><Reveal delay={i * 0.1} className="h-full"><div className="glass glass-hover h-full rounded-[32px] p-8 transition-all duration-500">
                            <span aria-hidden className="block text-5xl font-mono font-bold text-ink/15 mb-8">0{i + 1}</span>
                            <p className="text-lg md:text-xl text-ink/85 leading-relaxed">{r}</p>
                        </div></Reveal></li>
                    ))}
                </ul>
                <p className="mt-10 flex items-center gap-3 text-lg text-ink/80"><ShieldCheck className="w-6 h-6 text-brand-cyan a-beat" aria-hidden /><span>See <Link href="/trust-and-compliance" className="text-brand-cyan underline underline-offset-4">Trust and Compliance</Link>.</span></p>
            </Band>

            <Closing heading="See how the technology fits your program." body="We can walk through how validation, qualification and reporting would work for your audience." button="Request a Consultation" />
        </PageShell>
    );
}
