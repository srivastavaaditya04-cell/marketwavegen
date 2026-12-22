import { Container } from "@/components/ui/container";
import { Accent, Band, Closing, CtaLink, Heading, PageHero, PageShell } from "@/components/site/kit";
import { Reveal, ScrollSteps } from "@/components/site/motion";
import { BarsPanel, ChecklistPanel, ConversationPanel, HandoffPanel, HubPanel, PeoplePanel, ReviewPanel } from "@/components/site/visuals";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/how-we-work",
    "How We Run B2B Demand Generation Programs | Market Wavegen",
    "The six steps behind a Market Wavegen program: audience definition, data validation, channel planning, qualification, handoff and review."
);

const steps = [
    { title: "Define the audience and objective.", text: "We agree who you want to reach, what a qualified conversation means to your sales team, and how success will be measured. This includes ideal customer profile and the buying group inside each account." },
    { title: "Validate the data.", text: "Contact, role and organization details are checked before outreach begins. Consent and regional requirements are confirmed for each market." },
    { title: "Plan channels and content.", text: "We choose the combination of email, voice and content channels that suits the audience and the asset and prepare the messaging." },
    { title: "Engage and qualify.", text: "Outreach goes out. Responses are followed up by people who confirm interest, project context and timing before anything reaches sales." },
    { title: "Hand off with context.", text: "Handoffs sales can act on, with the context in front of them." },
    { title: "Review and refine.", text: "We review results with you against the agreed measures and adjust audience, messaging or channel mix for the next round." },
];

// Same order as steps
const visuals = [
    <PeoplePanel key="0" />,
    <ChecklistPanel key="1" labels={["Contact", "Role", "Organization", "Consent"]} />,
    <HubPanel key="2" labels={["Email", "Voice", "Content"]} />,
    <ConversationPanel key="3" labels={["Interest", "Timing"]} />,
    <HandoffPanel key="4" />,
    <ReviewPanel key="5" />,
];

export default function HowWeWorkPage() {
    return (
        <PageShell>
            <PageHero
                title={<>A program you can follow from<br /><Accent>first contact to handoff.</Accent></>}
                lead="Every program runs through the same six steps, with agreed definitions at the start and reporting throughout."
            >
                <CtaLink href={CONTACT_PATH}>Request a Consultation</CtaLink>
            </PageHero>

            <Container className="pb-16 md:pb-24">
                <ScrollSteps steps={steps} visuals={visuals} />
            </Container>

            <Band glow="wash">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <Reveal from="scale" className="order-last lg:order-first w-full aspect-[4/3] max-w-xl mx-auto"><BarsPanel label="Reporting" /></Reveal>
                    <div>
                        <Heading className="mb-8">What <Accent tone="warm">you will see</Accent></Heading>
                        <Reveal><p className="text-lg md:text-xl text-ink/65 leading-relaxed border-l-2 border-[#0158e6] pl-6 md:pl-8">Reporting is agreed at the start and delivered on a regular rhythm. It shows what was sent, who responded, how contacts were qualified and what was handed to sales, using the definitions you approved.</p></Reveal>
                    </div>
                </div>
            </Band>

            <Closing heading="Ask to see how a program would run." body="We can walk through the steps, quality checks and reporting using your audience and markets." button="Request a Consultation" />
        </PageShell>
    );
}
