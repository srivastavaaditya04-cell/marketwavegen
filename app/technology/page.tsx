import Image from "next/image";
import Link from "next/link";
import { Eye, Flag, MessagesSquare, Radar } from "lucide-react";
import { Accent, Band, Closing, CtaLink, Heading, IconTile, PageHero, PageShell, SURFACES, type Tone } from "@/components/site/kit";
import { Container } from "@/components/ui/container";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
    "/technology",
    "Marketing Technology: ConvrsAI and Mantech Mark | Market Wavegen",
    "The technology behind Market Wavegen programs: validation, AI-assisted qualification and campaign visibility, always supervised by people."
);

// Descriptions use the document's "Default if unconfirmed" wording until product owners confirm more.
const tools = [
    { id: "mantech-mark", name: "Mantech Mark", icon: Radar, tone: "blue" as Tone, text: "Mantech Mark is our signal intelligence platform. It supports validation and prioritization." },
    { id: "convrsai", name: "ConvrsAI", icon: MessagesSquare, tone: "cyan" as Tone, text: "ConvrsAI supports validation and AI-assisted qualification by email and voice, inside a process that people supervise." },
    { id: "flip-signals", name: "Flip Signals", icon: Flag, tone: "yellow" as Tone, text: "Flip Signals is a related Market Wavegen brand that looks at public information to help understand the situations accounts are in." },
];

const responsible = [
    "AI supports validation and qualification. People review outcomes and handle judgement calls.",
    "We describe what each tool does and do not claim capabilities we cannot demonstrate.",
    "If you ask how AI is used in your program, we will explain it in writing.",
];

export default function TechnologyPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Technology that supports the work. <Accent>People stay accountable for it.</Accent></>}
                subheading="We use technology to validate data, support qualification and make campaigns easier to see. Judgement, conversation and review stay with people."
            >
                <CtaLink href={CONTACT_PATH}>Request a Consultation</CtaLink>
            </PageHero>

            <Container className="pb-6 md:pb-10">
                <div className="relative h-56 md:h-80 rounded-[2.5rem] overflow-hidden border border-[#33b5ff]/30 bg-black">
                    <Image src="/images/about/signal.png" alt="" fill priority sizes="(min-width: 1400px) 1336px, 100vw" className="object-cover object-[50%_55%]" />
                </div>
            </Container>

            <Band glow="split">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>How we <Accent tone="warm">use technology</Accent></Heading>
                    <p className="text-lg text-ink/75 leading-relaxed">Technology is useful where work is repetitive, large or time-sensitive: checking data, prioritizing accounts, supporting first-line qualification, and assembling reports. It is less useful where context matters, such as deciding whether a conversation shows genuine interest. We design each program so the right task goes to the right party.</p>
                </div>
            </Band>

            <Band glow="wash">
                <div className="grid lg:grid-cols-3 gap-6">
                    {tools.map((t) => (
                        <section key={t.id} id={t.id} className={cn("scroll-mt-24 rounded-[2rem] border p-8 md:p-10 transition-colors", SURFACES[t.tone])}>
                            <IconTile icon={t.icon} tone={t.tone} className="mb-8" />
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.name}</h2>
                            <p className="text-lg text-ink/75 leading-relaxed">{t.text}</p>
                        </section>
                    ))}
                    <section id="intentpulse" className="scroll-mt-24 lg:col-span-3 grid lg:grid-cols-2 gap-6 lg:gap-20 rounded-[2rem] border surface surface-mix p-8 md:p-12">
                        <div>
                            <IconTile icon={Eye} tone="cyan" className="mb-8" />
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">IntentPulse</h2>
                            <span className="inline-block rounded-full bg-[#efef39] text-black text-sm font-semibold px-3 py-0.5">Preview</span>
                        </div>
                        <div className="space-y-5 text-lg md:text-xl text-ink/75 leading-relaxed">
                            <p>We are developing a way to connect email click reporting with landing-page activity and behavioral signals. The aim is clearer insight into how campaign recipients interact, reported with a confidence level rather than as fact.</p>
                            <p>This capability does not identify an individual or company from anonymous activity unless and until that is confirmed.</p>
                        </div>
                    </section>
                </div>
            </Band>

            <Band glow="cyan">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>How we <Accent tone="cool">use AI responsibly</Accent></Heading>
                    <ul className="space-y-5 text-lg text-ink/80 leading-relaxed list-disc pl-5 marker:text-brand-cyan">
                        {responsible.map((r) => <li key={r}>{r}</li>)}
                        <li>See <Link href="/trust-and-compliance" className="text-brand-cyan underline underline-offset-4">Trust and Compliance</Link>.</li>
                    </ul>
                </div>
            </Band>

            <Closing heading="See how the technology fits your program." body="We can walk through how validation, qualification and reporting would work for your audience." button="Request a Consultation" />
        </PageShell>
    );
}
