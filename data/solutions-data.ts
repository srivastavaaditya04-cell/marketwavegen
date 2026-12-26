
import {
    Database,
    FileText,
    Globe,
    Activity,
    Workflow,
    Layout,
    Mail
} from "lucide-react";

/** The company's own published attribution for the 32M and 498M figures. */
export const figuresSource = "Source: Mantech Mark™, Market Wavegen's signal intelligence platform.";

export const solutionsData = [
    {
        id: "01",
        title: "Data Empowerment",
        subtitle: "Accurate, Verified Data Powering Every Activation.",
        icon: Database,
        details: {
            title: "Includes",
            items: [
                "Identity verification",
                "Email and phone validation",
                "Technographics and firmographics",
                "Consent lineage",
                "Regional compliance mapping"
            ]
        },
        outcome: "Reliable targeting, lower bounce rates, and cleaner CRM data."
    },
    {
        id: "02",
        title: "Compelling Content Craft",
        subtitle: "Content Created from Signals, Not Assumptions.",
        icon: FileText,
        details: {
            title: "Deliverables",
            items: [
                "Executive guides",
                "Industry reports",
                "Persona-specific messaging",
                "ABM and nurture sequences",
                "Landing pages",
                "SDR scripts"
            ]
        },
        outcome: "Higher engagement and faster mid-funnel movement."
    },
    {
        id: "03",
        title: "Language Precision",
        subtitle: "Localized Messaging That Converts.",
        icon: Globe,
        details: {
            title: "Regions",
            items: [
                "US", "UK", "Canada", "India", "SEA", "ANZ",
                "LATAM", "UAE", "KSA", "DACH", "France", "Nordics"
            ]
        },
        outcome: "Better resonance, faster decisions, and reduced friction across markets."
    },
    {
        id: "04",
        title: "Powered by Mantech Mark™",
        subtitle: "32M+ Daily Signals → Predictive Insight → Account Prioritization → Faster Pipeline.",
        icon: Activity,
        details: {
            title: "Signal Types",
            items: [
                "Product comparisons",
                "Renewal intent",
                "Churn indicators",
                "Research behavior",
                "Funding and leadership updates",
                "Tech-stack shifts",
                "Industry trend alignment"
            ]
        },
        outcome: "Earlier access to in-market buyers and real-time prioritization."
    },
    {
        id: "05",
        title: "Unified Revenue Engine",
        subtitle: "From Signal to Closed Deal.",
        icon: Workflow,
        details: {
            title: "Flow",
            items: [
                "Data", "Content", "Signals", "Outreach", "Conversation", "Opportunity", "Pipeline"
            ]
        },
        outcome: "Predictable GTM outcomes and clearer ROI."
    },
    {
        id: "06",
        title: "Hyper-Personalized Landing Pages & Verified Content Experiences",
        subtitle: "Personalized Buyer Journeys That Adapt, Engage, and Verify Prospect Interest.",
        icon: Layout,
        details: {
            title: "Capabilities",
            items: [
                "Dynamic landing pages tailored by company, industry, role, and intent",
                "Personalized headlines, messaging, proof points, and recommendations",
                "Regional-language landing page personalization",
                "OTP-based email verification to confirm genuine prospect interest",
                "Secure content access after 5-digit OTP verification",
                "Multi-asset views and download tracking",
                "Landing page clicks tracking, engagement scoring, and lead prioritization",
                "Intent-driven CTAs and journey-based personalization"
            ]
        },
        outcome: "Verified prospects, higher engagement, and actionable insights into buyer intent and content interactions."
    },
    {
        id: "07",
        title: "Hyper-Personalized Email Marketing",
        subtitle: "Emails Tailored to Every Prospect, Their Interests, and Language.",
        icon: Mail,
        details: {
            title: "Features",
            items: [
                "Dynamic content personalized by company, industry, role, and buyer intent",
                "Personalized subject lines, messaging, and CTAs",
                "Regional-language and localized email campaigns",
                "Intent-triggered journeys based on prospect engagement",
                "Industry-specific campaigns for webinars, events, and content offers",
                "Modular email templates with dynamic content",
                "Behavior-based follow-ups and nurturing sequences",
                "Engagement tracking across clicks, responses, and conversions"
            ]
        },
        outcome: "Higher engagement, meaningful conversations, and better conversions."
    }
];

export const solutionsFAQ = [
    {
        question: "How does Market Wavegen ensure data accuracy and freshness?",
        answer: "Data is continuously verified through identity validation, behavioral analysis, technographics, and consent tracking to maintain activation-ready accuracy."
    },
    {
        question: "What makes Market Wavegen content more effective than traditional messaging?",
        answer: "Content is created using real buyer signals and emotional intent indicators, ensuring relevance, proper timing, and stronger engagement."
    },
    {
        question: "How does localization go beyond translation?",
        answer: "Localization includes language nuance, cultural relevance, compliance alignment, and market-specific buying behavior rather than direct translation."
    },
    {
        question: "How does signal intelligence improve pipeline performance?",
        answer: "Signals reveal buyer readiness, urgency, and motivation, enabling earlier engagement, improved prioritization, and higher conversion probability."
    },
    {
        question: "Is the solution scalable across regions and business units?",
        answer: "Yes. The unified revenue engine is designed for global scalability while maintaining centralized governance, visibility, and performance tracking."
    }
];

