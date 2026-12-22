import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, IconTile, PageHero, PageShell, SURFACES, type Tone } from "@/components/site/kit";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
    "/resources",
    "B2B Demand Generation Insights and White Papers | Market Wavegen",
    "Articles and research from Market Wavegen on B2B demand generation, audience targeting, qualification and campaign measurement."
);

const sections = [
    { title: "Blog", href: "/blogs", icon: Newspaper, tone: "blue" as Tone, text: "Short articles on how B2B marketing teams plan, run and measure demand programs." },
    { title: "Case studies", href: "/case-study", icon: FileText, tone: "cyan" as Tone },
    { title: "White papers", href: "/white-papers", icon: BookOpen, tone: "yellow" as Tone, text: "Longer research and guidance for marketing leaders." },
];

export default function ResourcesPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Insights for <Accent>B2B marketing teams.</Accent></>}
                subheading="Practical writing on demand generation, audience strategy, qualification and measurement."
            />
            <Container className="pb-12 md:pb-20">
                <div className="grid lg:grid-cols-3 gap-5">
                    {sections.map((s) => (
                        <Link key={s.href} href={s.href} className={cn("group flex flex-col justify-between gap-16 h-full min-h-72 rounded-[2.5rem] border p-8 md:p-12 transition-colors", SURFACES[s.tone])}>
                            <div className="flex items-start justify-between">
                                <IconTile icon={s.icon} tone={s.tone} />
                                <ArrowUpRight className="w-8 h-8 text-ink/40 group-hover:text-brand-cyan transition-colors" aria-hidden />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-4">{s.title}</h2>
                                {s.text && <p className="text-lg text-ink/70 leading-relaxed">{s.text}</p>}
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </PageShell>
    );
}
