"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { serviceItems } from "@/data/services-content";

const inputClass =
    "w-full bg-ink/5 border border-ink/15 rounded-xl px-5 py-4 text-base text-ink focus:border-brand-cyan focus:outline-2 focus:outline-[#33b5ff]/40 transition-colors";

function Field({ label, name, type = "text", autoComplete }: { label: string; name: string; type?: string; autoComplete?: string }) {
    const id = useId();
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-semibold text-ink mb-2">
                {label} <span className="text-red-500" aria-hidden>*</span>
            </label>
            <input id={id} name={name} type={type} required maxLength={200} autoComplete={autoComplete} className={inputClass} />
        </div>
    );
}

/** Enquiry form. Saves through the existing /api/submit route, so the Google Sheet columns stay the same. */
export function CampaignForm({ source, withServices = false }: { source: string; withServices?: boolean }) {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const goalId = useId();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const get = (k: string) => String(data.get(k) ?? "").trim();
        const services = data.getAll("services").join(", ");
        setStatus("loading");
        try {
            const res = await fetch("/api/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    source,
                    name: get("name"),
                    email: get("email"),
                    company: get("company"),
                    subject: "Discuss Your Campaign",
                    message: [
                        `Role: ${get("role")}`,
                        `Markets of interest: ${get("markets")}`,
                        ...(services ? [`Services: ${services}`] : []),
                        `Would like to achieve: ${get("goal")}`,
                    ].join("\n"),
                }),
            });
            if (!res.ok) throw new Error(`Submit failed: ${res.status}`);
            form.reset();
            setStatus("success");
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div role="status" className="glass rounded-[2rem] shadow-2xl p-8 md:p-10">
                <p className="text-2xl font-bold text-ink mb-2">Thank you. Your message has been sent.</p>
                <p className="text-lg text-ink/70">A member of the team will respond.</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="glass rounded-[2rem] shadow-2xl p-6 md:p-10 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" autoComplete="name" />
                <Field label="Work email" name="email" type="email" autoComplete="email" />
                <Field label="Company" name="company" autoComplete="organization" />
                <Field label="Role" name="role" autoComplete="organization-title" />
            </div>
            <Field label="Markets of interest" name="markets" />
            {withServices && (
                <fieldset>
                    <legend className="text-sm font-semibold text-ink mb-3">Services you are considering</legend>
                    <div className="grid sm:grid-cols-2 gap-x-5 gap-y-3">
                        {serviceItems.map((s) => (
                            <label key={s.id} className="flex items-start gap-3 text-sm text-ink/80 cursor-pointer">
                                <input type="checkbox" name="services" value={s.title} className="mt-0.5 w-4 h-4 shrink-0 accent-[#0158e6]" />
                                {s.title}
                            </label>
                        ))}
                    </div>
                </fieldset>
            )}
            <div>
                <label htmlFor={goalId} className="block text-sm font-semibold text-ink mb-2">
                    What would you like to achieve? <span className="text-red-500" aria-hidden>*</span>
                </label>
                <textarea id={goalId} name="goal" required rows={4} maxLength={3000} className={`${inputClass} resize-y`} />
            </div>
            <p className="text-sm text-ink/60">
                We will use these details to respond to your enquiry. See our{" "}
                <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-brand-cyan">Privacy Policy</Link>.
            </p>
            {status === "error" && (
                <p role="alert" className="text-sm font-semibold text-red-500">
                    Your message was not sent. Please try again, or email sales@marketwavegen.com.
                </p>
            )}
            <button
                type="submit"
                disabled={status === "loading"}
                className="w-full min-h-16 rounded-2xl bg-[#0158e6] hover:bg-[#0046b8] disabled:opacity-60 shadow-[0_10px_30px_-8px_rgba(1,88,230,0.6)] text-white text-lg font-bold transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
                {status === "loading" ? "Sending..." : "Discuss Your Campaign"}
            </button>
        </form>
    );
}
