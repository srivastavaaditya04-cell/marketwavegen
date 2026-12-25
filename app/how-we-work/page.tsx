import { Container } from "@/components/ui/container";
import { Accent, Band, Closing, CtaLink, Heading, PageHero, PageShell } from "@/components/site/kit";
import { Reveal, ScrollSteps } from "@/components/site/motion";
import { BarsPanel, ChecklistPanel, ConversationPanel, HandoffPanel, HubPanel, PeoplePanel, ReviewPanel } from "@/components/site/visuals";
import { howWeWork } from "@/data/suggestions-2412";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/how-we-work",
    "How We Run B2B Demand Generation Programs | Market Wavegen",
    "The six steps behind a Market Wavegen program: audience definition, data validation, channel planning, qualification, handoff and review."
);

// Same order as steps
const visuals = [
    <PeoplePanel key="0" />,
    <ChecklistPanel key="1" labels={["Company", "Contact", "Job title", "Industry"]} />,
    <HubPanel key="2" labels={["Content syndication", "Email", "Telemarketing"]} />,
    <ConversationPanel key="3" labels={["Email", "Voice"]} />,
    <HandoffPanel key="4" />,
    <ReviewPanel key="5" />,
];

export default function HowWeWorkPage() {
    return (
        <PageShell>
            <PageHero
                title={<>From Target Audience to Qualified Pipeline.<br /><Accent>Six Steps. One Connected Process.</Accent></>}
                lead={howWeWork.intro[0]}
                body={howWeWork.intro[1]}
            >
                <CtaLink href={CONTACT_PATH}>{howWeWork.button}</CtaLink>
            </PageHero>

            <Container className="pb-16 md:pb-24">
                <ScrollSteps steps={howWeWork.steps} visuals={visuals} />
            </Container>

            <Band glow="wash">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <Reveal from="scale" className="order-last lg:order-first w-full aspect-[4/3] max-w-xl mx-auto"><BarsPanel label="Reporting" /></Reveal>
                    <div>
                        <Heading className="mb-8">Reporting and <Accent tone="warm">Accountability</Accent></Heading>
                        <Reveal className="space-y-5">
                            <p className="text-xl md:text-2xl font-medium text-ink">{howWeWork.report.lead}</p>
                            <p className="text-lg md:text-xl text-ink/65 leading-relaxed border-l-2 border-[#0158e6] pl-6 md:pl-8">{howWeWork.report.text}</p>
                        </Reveal>
                    </div>
                </div>
            </Band>

            <Closing heading="Ask to see how a program would run." body="We can walk through the steps, quality checks and reporting using your audience and markets." button="Request a Consultation" />
        </PageShell>
    );
}
