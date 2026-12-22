import Link from "next/link";
import { ArrowRight, Plus, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/** Shared building blocks for the content pages. Same colours and shapes as the rest of the site. */

import { CONTACT_PATH } from "@/lib/paths";

export function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <main className="relative w-full bg-page text-ink overflow-hidden antialiased pt-28 md:pt-40">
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
                "inline-flex items-center justify-center gap-2 min-h-12 md:min-h-14 px-6 md:px-8 py-3 rounded-full text-base font-semibold text-center transition-colors",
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

export function PageHero({ title, subheading, children }: {
    title: React.ReactNode;
    subheading: string;
    children?: React.ReactNode;
}) {
    return (
        <Container className="pb-14 md:pb-20">
            <h1 className="max-w-5xl text-4xl md:text-6xl font-bold leading-[1.1] text-balance mb-6">{title}</h1>
            <p className="max-w-3xl text-lg md:text-xl text-ink/75 leading-relaxed border-l-4 border-[#efef39] pl-5">{subheading}</p>
            {children && <div className="mt-8 md:mt-10">{children}</div>}
        </Container>
    );
}

/** The site's four headline gradients. */
const ACCENTS = { blue: "accent-blue", warm: "accent-warm", duo: "accent-duo", cool: "accent-cool" };

export function Accent({ children, tone = "blue" }: { children: React.ReactNode; tone?: keyof typeof ACCENTS }) {
    return <span className={cn("accent", ACCENTS[tone])}>{children}</span>;
}

/** Tinted card surfaces, in the order the home page grid has always used them. */
export const SURFACES = { blue: "surface surface-blue", yellow: "surface surface-yellow", cyan: "surface surface-cyan" };
export type Tone = keyof typeof SURFACES;
export const TONES: Tone[] = ["blue", "yellow", "cyan"];

export function IconTile({ icon: Icon, tone = "blue", className }: { icon: LucideIcon; tone?: Tone; className?: string }) {
    return (
        <span className={cn("inline-flex items-center justify-center w-14 h-14 rounded-2xl border shrink-0 tile", `tile-${tone}`, className)} aria-hidden>
            <Icon className="w-7 h-7" strokeWidth={1.75} />
        </span>
    );
}

const GLOWS = { none: "", split: "glow-split", wash: "glow-wash", cyan: "glow-cyan" };

export function Band({ children, glow = "none", id, className }: {
    children: React.ReactNode;
    glow?: keyof typeof GLOWS;
    id?: string;
    className?: string;
}) {
    return (
        <section id={id} className={cn("band relative py-16 md:py-24 scroll-mt-20", className)}>
            {glow !== "none" && <div className={cn("absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]", GLOWS[glow])} />}
            <Container className="relative">{children}</Container>
        </section>
    );
}

export function Heading({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={cn("max-w-4xl", className)}>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-balance">{children}</h2>
            <div className="w-24 h-1 mt-6 bg-gradient-to-r from-[#0158e6] to-[#33b5ff]" />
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
        <section className="relative py-16 md:py-24">
            <Container className="relative">
                <div className="relative overflow-hidden rounded-[2.5rem] border panel-vivid p-8 md:p-16 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
                    <div className="relative flex-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight text-balance mb-4">{heading}</h2>
                        <p className="text-lg text-ink/70 leading-relaxed max-w-2xl">{body}</p>
                    </div>
                    <CtaLink href={href} className="panel-button relative self-start lg:self-center lg:max-w-xs">{button}</CtaLink>
                </div>
            </Container>
        </section>
    );
}

export type QA = { question: string; answer: string };

/** Native disclosure list: answers are in the page HTML even when closed. */
export function FaqList({ items }: { items: QA[] }) {
    return (
        <div className="space-y-4">
            {items.map((item) => (
                <details key={item.question} className="group rounded-2xl border border-ink/10 bg-ink/5 px-6 md:px-8 transition-colors hover:border-[#33b5ff]/40 faq-item">
                    <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <h3 className="text-lg md:text-xl font-semibold text-ink">{item.question}</h3>
                        <Plus className="w-6 h-6 mt-0.5 shrink-0 text-brand-cyan transition-transform group-open:rotate-45" aria-hidden />
                    </summary>
                    <p className="pb-7 pr-10 max-w-3xl text-lg text-ink/70 leading-relaxed">{item.answer}</p>
                </details>
            ))}
        </div>
    );
}

function accentLastWord(text: string) {
    const cut = text.lastIndexOf(" ") + 1;
    return <>{text.slice(0, cut)}<Accent tone="duo">{text.slice(cut)}</Accent></>;
}

export function FaqBand({ items, heading = "Frequently asked questions" }: { items: QA[]; heading?: string }) {
    return (
        <Band glow="cyan">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
                <Heading className="lg:col-span-4">{accentLastWord(heading)}</Heading>
                <div className="lg:col-span-8"><FaqList items={items} /></div>
            </div>
        </Band>
    );
}
