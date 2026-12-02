"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import Button from "../Button";

const terms = [
    { id: "1", label: "1 month" },
    { id: "3", label: "3 months" },
    { id: "6", label: "6 months" },
    { id: "12", label: "1 year" },
] as const;

type TermId = (typeof terms)[number]["id"];

type PackagePlan = {
    name: string;
    prices: Record<TermId, number>;
    features: string[];
    platforms?: string[];
};

const slide = { type: "spring" as const, stiffness: 380, damping: 34 };

const publishingPlans: PackagePlan[] = [
    {
        name: "Essential",
        prices: { "1": 499, "3": 1299, "6": 2299, "12": 3999 },
        features: [
            "Ebook formatting",
            "Paperback formatting",
            "Amazon KDP setup",
            "ISBN in your name",
            "Category placement",
            "Keyword setup",
            "Book description",
            "Cover file check",
        ],
    },
    {
        name: "Signature",
        prices: { "1": 999, "3": 2599, "6": 4599, "12": 7999 },
        features: [
            "Ebook formatting",
            "Paperback formatting",
            "Amazon KDP setup",
            "ISBN in your name",
            "Custom cover design",
            "Proofreading",
        ],
        platforms: ["Apple Books", "Barnes & Noble", "Kobo", "Google Play"],
    },
    {
        name: "Global",
        prices: { "1": 1799, "3": 4699, "6": 8299, "12": 12999 },
        features: [
            "Ebook formatting",
            "Paperback formatting",
            "Hardcover formatting",
            "Custom cover design",
            "Proofreading",
            "Amazon KDP setup",
            "Copyright filing",
        ],
        platforms: ["Apple Books", "Barnes & Noble", "Kobo", "Google Play", "Audible", "Spotify"],
    },
];

const marketingPlans: PackagePlan[] = [
    {
        name: "Launch",
        prices: { "1": 499, "3": 1349, "6": 2399, "12": 4199 },
        features: [
            "Amazon listing update",
            "Keyword research",
            "Category placement",
            "Book description",
            "Social launch kit",
            "One social platform",
        ],
    },
    {
        name: "Momentum",
        prices: { "1": 999, "3": 2699, "6": 4799, "12": 8399 },
        features: [
            "Amazon listing update",
            "Keyword research",
            "Category placement",
            "Book description",
            "Amazon Ads setup",
            "Amazon Ads management",
            "Email sequence",
            "Reader outreach",
        ],
        platforms: ["Instagram", "Facebook"],
    },
    {
        name: "Reach",
        prices: { "1": 1799, "3": 4799, "6": 8599, "12": 14999 },
        features: [
            "Amazon listing update",
            "Keyword research",
            "Book description",
            "Amazon Ads management",
            "Press release",
            "Media pitching",
            "Podcast pitching",
        ],
        platforms: ["Instagram", "Facebook", "Google", "BookTok", "Goodreads"],
    },
];

const copy = {
    publishing: {
        title: "Pick a package and a",
        highlight: "term",
        plans: publishingPlans,
        service: "book-publishing",
        bestValue: { "1": "Essential", "3": "Signature", "6": "Signature", "12": "Global" } as Record<TermId, string>,
    },
    marketing: {
        title: "Pick a package and a",
        highlight: "term",
        plans: marketingPlans,
        service: "book-marketing",
        bestValue: { "1": "Launch", "3": "Momentum", "6": "Momentum", "12": "Reach" } as Record<TermId, string>,
    },
};

function formatMoney(value: number) {
    return `$${value.toLocaleString("en-US")}`;
}

function useDelayedFlag(value: boolean) {
    const [flag, setFlag] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setFlag(value), value ? 180 : 260);
        return () => clearTimeout(timer);
    }, [value]);

    return flag;
}

export default function ServicePackages({ kind }: { kind: "publishing" | "marketing" }) {
    const router = useRouter();
    const [term, setTerm] = useState<TermId>("1");
    const content = copy[kind];
    const selected = terms.find((item) => item.id === term) ?? terms[0];

    return (
        <section id="packages" className="bg-white bg-[url('/why-aero-gradient-bg.webp')] bg-contain bg-left bg-no-repeat py-20">
            <div className="mx-auto max-w-[1140px] px-6">
                <div className="mx-auto mb-10 max-w-3xl text-center">
                    <h2 className="font-syne text-4xl font-semibold leading-[1.1] text-brand-primary md:text-5xl">
                        {content.title}{" "}
                        <span className="font-shaded text-[50px] font-[300] text-brand-secondary italic max-sm:text-[36px]">
                            {content.highlight}
                        </span>
                    </h2>
                </div>

                <div
                    role="radiogroup"
                    aria-label="Package length"
                    className="mx-auto mb-14 grid max-w-xl grid-cols-2 gap-2 rounded-2xl bg-gray-200 p-1.5 sm:grid-cols-4"
                >
                    {terms.map((item) => {
                        const active = term === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setTerm(item.id)}
                                className={`relative cursor-pointer rounded-xl px-3 py-3 font-poppins text-sm font-semibold ${
                                    active ? "text-white" : "text-gray-500 hover:text-gray-700"
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId={`${kind}-term-bg`}
                                        className="absolute inset-0 rounded-xl bg-brand-primary shadow-sm"
                                        transition={slide}
                                    />
                                )}
                                <span className="relative z-10">{item.label}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="mt-8 grid items-stretch gap-8 md:grid-cols-3">
                    {content.plans.map((plan, index) => (
                        <PlanCard
                            key={plan.name}
                            kind={kind}
                            plan={plan}
                            term={term}
                            termLabel={selected.label}
                            highlighted={plan.name === content.bestValue[term]}
                            index={index}
                            onStart={() =>
                                router.push(
                                    `/contact-us?service=${content.service}&package=${encodeURIComponent(plan.name)}&term=${term}`
                                )
                            }
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function PlanCard({
    kind,
    plan,
    term,
    termLabel,
    highlighted,
    index,
    onStart,
}: {
    kind: string;
    plan: PackagePlan;
    term: TermId;
    termLabel: string;
    highlighted: boolean;
    index: number;
    onStart: () => void;
}) {
    const [open, setOpen] = useState(false);
    const light = useDelayedFlag(highlighted);

    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="relative flex h-full flex-col rounded-2xl border border-gray-300 bg-white text-brand-black shadow-xl"
        >
            {highlighted && (
                <motion.span
                    layoutId={`${kind}-plan-bg`}
                    className="absolute inset-0 rounded-2xl bg-brand-primary"
                    transition={slide}
                />
            )}
            {highlighted && (
                <span className="absolute -top-3 left-8 z-20 rounded-full border-2 border-brand-primary bg-white px-3 py-1 font-poppins text-[11px] font-bold uppercase tracking-wide text-brand-primary shadow-sm">
                    Best value
                </span>
            )}

            <div className="relative z-10 flex h-full flex-col px-8 py-7">

                <h3 className={`mb-4 font-syne text-2xl font-bold transition-colors duration-300 ${light ? "text-white" : "text-brand-primary"}`}>
                    {plan.name}
                </h3>

                <div className="mb-1">
                    <span className={`font-syne text-4xl font-bold transition-colors duration-300 ${light ? "text-white" : "text-brand-black"}`}>
                        {formatMoney(plan.prices[term])}
                    </span>
                </div>
                <p className={`mb-8 text-sm transition-colors duration-300 ${light ? "text-white/80" : "text-gray-400"}`}>
                    {termLabel}
                </p>

                <ul className="mb-10 flex-grow space-y-3">
                    {plan.features.map((feature) => (
                        <Feature key={feature} light={light}>
                            {feature}
                        </Feature>
                    ))}
                    {plan.platforms && plan.platforms.length > 0 && (
                        <li>
                            <button
                                type="button"
                                aria-expanded={open}
                                onClick={() => setOpen((value) => !value)}
                                className={`flex cursor-pointer items-center gap-3 text-sm font-semibold transition-colors duration-300 ${light ? "text-white" : "text-brand-primary"}`}
                            >
                                <ChevronDown size={16} strokeWidth={2.5} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                                More
                            </button>
                            {open && (
                                <ul className="mt-3 space-y-3 pl-1">
                                    {plan.platforms.map((platform) => (
                                        <Feature key={platform} light={light}>
                                            {platform}
                                        </Feature>
                                    ))}
                                </ul>
                            )}
                        </li>
                    )}
                </ul>

                <div className="mt-auto">
                    <Button
                        type="button"
                        variant={light ? "secondary" : "primary"}
                        className="!h-12 !w-full !max-w-none !rounded-full !text-base"
                        onClick={onStart}
                    >
                        Get started
                    </Button>
                </div>
            </div>
        </motion.article>
    );
}

function Feature({ light, children }: { light: boolean; children: string }) {
    return (
        <li className="flex items-center gap-3 text-sm font-medium">
            <span className="flex-shrink-0 rounded-full bg-[#00D084] p-0.5 text-white">
                <Check size={10} strokeWidth={4} />
            </span>
            <span className={`transition-colors duration-300 ${light ? "text-white" : "text-gray-600"}`}>{children}</span>
        </li>
    );
}
