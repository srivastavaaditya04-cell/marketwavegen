import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, PageHero, PageShell } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { BarsPanel, ChecklistPanel, DocumentsPanel, LiveIcon } from "@/components/site/visuals";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
    "/resources",
    "B2B Demand Generation Insights and White Papers | Market Wavegen",
    "Articles and research from Market Wavegen on B2B demand generation, audience targeting, qualification and campaign measurement."
);

const sections = [
    { title: "Blog", href: "/blogs", icon: Newspaper, text: "Short articles on how B2B marketing teams plan, run and measure demand programs.", visual: <ChecklistPanel labels={["Plan", "Run", "Measure"]} icon={Newspaper} /> },
    { title: "Case studies", href: "/case-study", icon: FileText, visual: <BarsPanel label="Case studies" /> },
    { title: "White papers", href: "/white-papers", icon: BookOpen, text: "Longer research and guidance for marketing leaders.", visual: <DocumentsPanel labels={["Research", "White papers", "Guidance"]} /> },
];

export default function ResourcesPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Insights for<br /><Accent>B2B marketing teams.</Accent></>}
                lead="Practical writing on demand generation, audience strategy, qualification and measurement."
            />
            <Container className="pb-12 md:pb-20">
                <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                    {sections.map((s, i) => (
                        <Reveal key={s.href} delay={i * 0.1} className="h-full">
                            <Link href={s.href} className="group glass flex flex-col h-full rounded-[2.5rem] p-6 md:p-8 transition-all duration-500">
                                <div className="aspect-[4/3]">{s.visual}</div>
                                <div className="mt-8 flex items-start justify-between">
                                    <LiveIcon icon={s.icon} tone={i === 1 ? "yellow" : "cyan"} move="float" delay={i * 0.6} />
                                    <ArrowUpRight className="w-7 h-7 text-ink/40 group-hover:text-brand-cyan transition-colors" aria-hidden />
                                </div>
                                <h2 className={cn("text-2xl md:text-3xl font-bold mt-6", s.text && "mb-3")}>{s.title}</h2>
                                {s.text && <p className="text-lg text-ink/65 leading-relaxed">{s.text}</p>}
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </PageShell>
    );
}
