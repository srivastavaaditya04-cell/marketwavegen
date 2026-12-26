import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { FaqList, type QA } from "@/components/site/faq-list";
import { Reveal } from "@/components/site/motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/** Shared building blocks for the content pages. Same colours and shapes as the rest of the site. */

import { CONTACT_PATH } from "@/lib/paths";

export function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <main className="relative w-full bg-page text-ink overflow-x-clip antialiased pt-28 md:pt-40">
            <div className="absolute inset-x-0 top-0 h-[900px] glow-page [mask-image:linear-gradient(to_bottom,black_40%,transparent)] pointer-events-none" />
            <div className="relative">{children}</div>
        </main>
    );
}

export function CtaLink({ href, children, variant = "primary", className }: {
    href: string;
    children: React.ReactNode;
    variant?: "primary" | "secondary";
    className?: string;
}) {
    return (
        <Link
            href={href}
            className={cn(
                "inline-flex items-center justify-center gap-2 min-h-12 md:min-h-14 px-6 md:px-8 py-3 rounded-full text-base font-semibold text-center transition-all duration-300 hover:scale-[1.03]",
                "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#33b5ff]",
                variant === "primary"
                    ? "bg-[#0158e6] hover:bg-[#0046b8] text-white shadow-[0_10px_30px_-8px_rgba(1,88,230,0.6)]"
                    : "border border-ink/20 text-ink hover:border-brand-cyan hover:text-brand-cyan",
                className
            )}
        >
            {children}
            {variant === "primary" && <ArrowRight className="w-5 h-5 shrink-0" aria-hidden />}
        </Link>
    );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2 font-semibold text-brand-cyan hover:underline underline-offset-4">
            {children} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
        </Link>
    );
}

/** Inner page header: big two-tone title, first line of the introduction in italics beside the yellow bar. */
export function PageHero({ title, lead, body, children }: {
    title: React.ReactNode;
    lead: string;
    body?: string;
    children?: React.ReactNode;
}) {
    return (
        <Container className="pb-16 md:pb-24">
            <Reveal className="max-w-6xl">
                <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6 leading-[1.08]">{title}</h1>
                <p className="max-w-4xl text-xl md:text-2xl font-light text-ink/90 border-l-4 border-[#efef39] pl-4 italic mb-6">{lead}</p>
                {body && <p className="text-lg text-ink/65 max-w-3xl leading-relaxed">{body}</p>}
                {children && <div className="mt-8">{children}</div>}
            </Reveal>
        </Container>
    );
}

/** The site's four headline gradients. */
const ACCENTS = { blue: "accent-blue", warm: "accent-warm", duo: "accent-duo", cool: "accent-cool" };

export function Accent({ children, tone = "blue" }: { children: React.ReactNode; tone?: keyof typeof ACCENTS }) {
    return <span className={cn("accent", ACCENTS[tone])}>{children}</span>;
}

const GLOWS = { none: "", split: "glow-split", wash: "glow-wash", cyan: "glow-cyan" };

export function Band({ children, glow = "none", id, className }: {
    children: React.ReactNode;
    glow?: keyof typeof GLOWS;
    id?: string;
    className?: string;
}) {
    return (
        <section id={id} className={cn("band relative py-20 md:py-28 scroll-mt-20", className)}>
            {glow !== "none" && <div className={cn("absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]", GLOWS[glow])} />}
            <Container className="relative">{children}</Container>
        </section>
    );
}

export function Heading({ children, className, caps = true }: { children: React.ReactNode; className?: string; caps?: boolean }) {
    return (
        <Reveal from="left" className={cn("max-w-5xl", className)}>
            <h2 className={cn("text-3xl sm:text-4xl md:text-6xl font-bold text-ink leading-[1.05]", caps ? "uppercase tracking-tighter" : "leading-tight")}>{children}</h2>
            <div className="w-24 h-1 mt-6 md:mt-8 bg-[#0158e6]" />
        </Reveal>
    );
}

/** Numbered row from the original Solutions page: text on one side, moving panel on the other, sides swapping each row. */
export function ZigZag({ index, id, visual, ownHeight, children }: { index: number; id?: string; visual: React.ReactNode; ownHeight?: boolean; children: React.ReactNode }) {
    const even = index % 2 === 0;
    return (
        <section id={id} className={cn("scroll-mt-28 flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20", !even && "md:flex-row-reverse")}>
            <Reveal from={even ? "left" : "right"} className="flex-1 min-w-0 w-full space-y-6 md:space-y-8">
                <div className="flex items-center gap-4" aria-hidden>
                    <span className="text-4xl md:text-5xl font-bold text-ink/15">{String(index + 1).padStart(2, "0")}</span>
                    <span className="h-px bg-ink/10 flex-1" />
                </div>
                {children}
            </Reveal>
            <Reveal from="scale" delay={0.2} className={cn("flex-1 min-w-0 w-full max-w-lg", !ownHeight && "aspect-[4/3]")}>{visual}</Reveal>
        </section>
    );
}

export function Label({ children, tone = "plain", className, as: Tag = "h3" }: { children: React.ReactNode; tone?: "plain" | "blue" | "cyan" | "yellow"; className?: string; as?: "h3" | "h4" | "p" }) {
    const colour = { plain: "text-ink/60", blue: "text-brand-blue", cyan: "text-brand-cyan", yellow: "text-brand-yellow" }[tone];
    return <Tag className={cn("text-xs font-bold uppercase tracking-widest mb-2", colour, className)}>{children}</Tag>;
}

/** Glass card with a label and ticked lines, for longer points. */
export function PointsCard({ label, items }: { label: string; items: string[] }) {
    return (
        <div className="glass rounded-2xl p-6">
            <Label className="mb-4">{label}</Label>
            <ul className="space-y-3">
                {items.map((item) => (
                    <li key={item} className="flex gap-3 text-ink/80 leading-snug"><CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-brand-cyan" aria-hidden />{item}</li>
                ))}
            </ul>
        </div>
    );
}

/** Tick-marked result line. */
export function Outcome({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex items-start gap-4">
            <span className="p-2 bg-[#0158e6]/15 rounded-lg shrink-0" aria-hidden><CheckCircle2 className="w-5 h-5 text-brand-blue a-beat" /></span>
            <div>
                <Label tone="blue" className="mb-1">{label}</Label>
                <p className="text-ink font-medium leading-relaxed">{children}</p>
            </div>
        </div>
    );
}

export function Closing({ heading, body, button, href = CONTACT_PATH }: {
    heading: string;
    body: string;
    button: string;
    href?: string;
}) {
    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
            <BackgroundBeams className="opacity-40" />
            <div className="absolute inset-0 glow-wash pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
            <Container className="relative">
                <Reveal className="max-w-6xl mx-auto">
                    <div className="glass backdrop-blur-xl relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center rounded-[40px] p-8 md:p-14 lg:p-16">
                        <h2 className="text-3xl md:text-5xl font-black text-ink leading-[1.05] uppercase tracking-tighter">{accentTail(heading)}</h2>
                        <div className="rounded-3xl border border-ink/10 bg-page/50 p-7 md:p-9">
                            <p className="text-ink/70 text-lg leading-relaxed mb-8">{body}</p>
                            <CtaLink href={href} className="w-full">{button}</CtaLink>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}

/** Colours the second half of a heading, as the original headings did. */
function accentTail(text: string) {
    const words = text.split(" ");
    const cut = Math.ceil(words.length / 2);
    return <>{words.slice(0, cut).join(" ")} <Accent>{words.slice(cut).join(" ")}</Accent></>;
}

export function FaqBand({ items, heading = "Frequently asked questions" }: { items: QA[]; heading?: string }) {
    const cut = heading.lastIndexOf(" ") + 1;
    return (
        <Band glow="cyan">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-32">
                        <span className="inline-block mb-8 p-4 rounded-2xl bg-[#efef39]/10" aria-hidden><HelpCircle className="w-10 h-10 text-brand-yellow a-nudge" /></span>
                        <Heading className="[&_h2]:md:text-5xl">{heading.slice(0, cut)}<span className="text-brand-cyan">{heading.slice(cut)}</span></Heading>
                    </div>
                </div>
                <div className="lg:col-span-8"><FaqList items={items} /></div>
            </div>
        </Band>
    );
}
