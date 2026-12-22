"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import { Reveal } from "@/components/site/motion";
import { cn } from "@/lib/utils";

export type QA = { question: string; answer: string };

/** Numbered accordion. Closed answers stay in the page HTML. */
export function FaqList({ items }: { items: QA[] }) {
    const [open, setOpen] = useState<number | null>(null);
    const id = useId();
    return (
        <div className="space-y-4">
            {items.map((item, i) => {
                const isOpen = open === i;
                return (
                    <Reveal key={item.question} delay={i * 0.08}>
                        <div className={cn("group glass rounded-2xl transition-all duration-300", isOpen && "glass-on")}>
                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={`${id}-${i}`}
                                    onClick={() => setOpen(isOpen ? null : i)}
                                    className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 cursor-pointer"
                                >
                                    <span className={cn("text-lg md:text-xl font-medium transition-colors group-hover:text-ink", isOpen ? "text-ink" : "text-ink/80")}>
                                        <span aria-hidden>0{i + 1}. </span>{item.question}
                                    </span>
                                    <span aria-hidden className={cn(
                                        "shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300",
                                        isOpen ? "bg-[#33b5ff] border-[#33b5ff] text-white rotate-180" : "border-ink/20 text-ink/60 group-hover:border-ink/50 group-hover:text-ink"
                                    )}>
                                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                    </span>
                                </button>
                            </h3>
                            <div id={`${id}-${i}`} className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100 visible" : "grid-rows-[0fr] opacity-0 invisible")}>
                                <div className="overflow-hidden">
                                    <p className="mx-6 md:mx-8 pb-8 pt-6 text-lg text-ink/70 leading-relaxed border-t border-ink/10">{item.answer}</p>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                );
            })}
        </div>
    );
}
