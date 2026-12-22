// Services page text, from the final "Market Wavegen website content page-by-page V2" document.
// Points marked [CONFIRM] in the document are left out until the team confirms them.
import { CONTACT_PATH } from "@/lib/paths";

export type ServiceItem = {
    id: string;
    title: string;
    what: string;
    challenge: string;
    support: string;
    useCases: string[];
    outcomes: string;
    cta: { label: string; href: string };
};

const discuss = { label: "Discuss Your Campaign", href: CONTACT_PATH };
const talk = { label: "Talk to Our Team", href: CONTACT_PATH };
const strategy = { label: "Build Your Demand Generation Strategy", href: CONTACT_PATH };

export const serviceItems: ServiceItem[] = [
    {
        id: "demand-generation-programs",
        title: "Demand generation programs",
        what: "Planned, multi-stage programs that move a defined audience from first contact to a qualified conversation.",
        challenge: "Activity across channels without a shared plan, audience definition or measure of success.",
        support: "We agree objectives and audience definitions, choose channels, run the program and manage performance against the measures you set.",
        useCases: ["Entering a new market", "Supporting a product launch", "Sustaining engagement in a priority segment"],
        outcomes: "A clear audience plan, consistent execution and reporting tied to the objectives agreed at the start.",
        cta: strategy,
    },
    {
        id: "b2b-lead-generation",
        title: "B2B lead generation",
        what: "Identification, outreach and qualification of professionals who match your target profile.",
        challenge: "Contact lists that look large but lack the right roles, accuracy or interest.",
        support: "We define criteria with you, validate contact and role data, engage through agreed channels and apply your qualification standard before delivery.",
        useCases: ["Event follow-up", "Regional expansion", "Filling a gap in a function or industry"],
        outcomes: "Contacts that meet agreed criteria, delivered with context on how they were engaged and qualified.",
        cta: discuss,
    },
    {
        id: "content-syndication",
        title: "Content syndication",
        what: "Promotion of your content to relevant professional audiences so interested readers can engage with it.",
        challenge: "Strong content that does not reach the people who would use it.",
        support: "We match each asset to audience criteria, run distribution, and review engagement and response quality with you.",
        useCases: ["White papers, research reports, guides and webinars", "Content-led campaigns"],
        outcomes: "Wider reach for existing content, and engagement data you can use for follow-up.",
        cta: discuss,
    },
    {
        id: "account-based-marketing",
        title: "Account-based marketing",
        what: "Campaigns focused on named or tiered target accounts and the buying groups inside them.",
        challenge: "Broad outreach that spreads effort across accounts that were never likely to buy.",
        support: "We build or refine account lists with you, identify relevant contacts, coordinate outreach across channels and report at account level.",
        useCases: ["Tiered ABM programs", "Coverage of key accounts in new regions"],
        outcomes: "Better coverage of target accounts and an account-level view of engagement.",
        cta: talk,
    },
    {
        id: "multichannel-demand-generation",
        title: "Multichannel demand generation",
        what: "Email, voice and content channels coordinated in one program plan.",
        challenge: "Single-channel outreach that reaches only part of a buying group, and channels run by separate vendors with separate reporting.",
        support: "We sequence channels around audience behavior and report across them in one view.",
        useCases: ["Complex-sale audiences", "Programs with several content assets", "Multi-market campaigns"],
        outcomes: "More consistent engagement and one account of what each channel contributed.",
        cta: { label: "Explore Our Capabilities", href: "#capabilities" },
    },
    {
        id: "email-marketing",
        title: "Email marketing",
        what: "Email outreach and nurture to defined professional audiences, built and run by our team.",
        challenge: "Email that is generic, poorly timed or hard to attribute.",
        support: "Audience-specific messaging, controlled sending, response handling and reporting, linked to content and qualification steps.",
        useCases: ["Content promotion", "Event invitations", "Nurture sequences", "Re-engagement of existing contacts"],
        outcomes: "Measured response by audience segment and clear signals for follow-up.",
        cta: discuss,
    },
    {
        id: "telemarketing-and-lead-qualification",
        title: "Telemarketing and lead qualification",
        what: "Human-led conversations that confirm interest, role, project context and timing.",
        challenge: "Meetings or leads handed to sales without enough context to act on.",
        support: "Trained callers follow qualification criteria agreed with you.",
        useCases: ["Qualifying content responders", "Appointment setting", "Verifying data on key accounts"],
        outcomes: "Handoffs sales can act on, with the context in front of them.",
        cta: talk,
    },
    {
        id: "audience-intelligence-and-targeting",
        title: "Audience intelligence and targeting",
        what: "Defining and building the audience: organizations, industries, job functions and seniority.",
        challenge: "Targeting based on broad database selection rather than an understanding of who buys.",
        support: "We work with you on ideal customer and buying group definitions, validate identity, role and consent, and refine the audience using campaign results.",
        useCases: ["Entering a new segment", "Rebuilding an out-of-date database", "Prioritizing accounts"],
        outcomes: "A defined, validated audience and a basis for deciding where to focus.",
        cta: strategy,
    },
    {
        id: "global-campaign-execution",
        title: "Global campaign execution",
        what: "Running programs across regions with local language, timing and data requirements in mind.",
        challenge: "Campaigns designed centrally that underperform or create risk in local markets.",
        support: "We adapt messaging and outreach to each market, map regional requirements before launch and report across regions in a consistent format.",
        useCases: ["Multi-market launches", "Regional rollouts", "Parallel campaigns with local variants"],
        outcomes: "Consistent execution across markets and a common view of performance.",
        cta: discuss,
    },
    {
        id: "marketing-technology",
        title: "Marketing technology",
        what: "Technology we use to support validation, qualification and campaign visibility.",
        challenge: "Manual processes that slow validation and obscure what is happening inside a campaign.",
        support: "Mantech Mark and ConvrsAI support validation, qualification and reporting, with people supervising the output.",
        useCases: ["Data validation", "AI-assisted email and voice qualification", "Campaign reporting"],
        outcomes: "Faster validation and clearer visibility, with human review where judgement matters.",
        cta: { label: "Explore Our Technology", href: "/technology" },
    },
];

export const servicesPageFaq = [
    { question: "Can services be bought separately?", answer: "Yes. Each service can run on its own or be combined into one program." },
    { question: "How is quality checked before a handoff?", answer: "Contacts are checked against the criteria agreed at the start." },
    { question: "Can you work with our CRM and marketing systems?", answer: "Delivery formats and integrations are agreed during scoping." },
    { question: "How is success measured?", answer: "Against the objectives and definitions set at the start, shown in regular reporting. Typical measures include engagement, qualified conversations and handoff acceptance by sales." },
];
