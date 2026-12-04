"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import PhoneButtons from "./PhoneButtons";
import Image from "next/image";
import { useState } from "react";
import { sendEmail } from "@/app/actions/email";
import { getFormTrackingPayload } from "@/lib/tracking";
import { openZendeskChat } from "@/lib/zendesk";
import { useRouter } from "next/navigation";

const badges = [
    "/hero-badge-1.webp",
    "/hero-badge-2.webp",
    "/hero-badge-3.webp",
    "/hero-badge-4.webp",
]

export default function HeroSection() {
    const router = useRouter();
    const [status, setStatus] = useState<{
        submitting: boolean;
        success: boolean | null;
        message: string;
    }>({
        submitting: false,
        success: null,
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus({ submitting: true, success: null, message: "" });
        console.log("Submitting form...");
        const formData = new FormData(form);
        const data = {
            name: formData.get("name"),
            phone: formData.get("phone"),
            email: formData.get("email"),
            message: formData.get("message"),
            formType: "Hero Section Form"
        };

        try {
            const result = await sendEmail({ ...data, ...getFormTrackingPayload() });
            console.log(result)
            console.log(result.success)
            if (result.success) {
                console.log("Form submission successful.");
                router.push("/thank-you");
            } else {
                console.log("Form submission failed.");
                setStatus({
                    submitting: false,
                    success: false,
                    message: "Failed to send. Try again.",
                });
            }
        } catch (error) {
            console.error("Error sending email:", error);
            setStatus({
                submitting: false,
                success: false,
                message: "An error occurred.",
            });
        }
    };

    return (
        <section className="relative min-h-screen flex items-start pt-[240px] max-sm:pt-[219px] overflow-x-clip overflow-hidden bg-[linear-gradient(180deg,#FFF8F0_0%,#FDECEC_42%,#E7F4EC_100%)] w-full max-w-full">
            <div className="absolute inset-0 bg-[url('/hero-bg.webp')] bg-cover bg-center opacity-[0.18] mix-blend-multiply" />
            <div className="xmas-snow" aria-hidden>
                {Array.from({ length: 22 }).map((_, i) => (
                    <span
                        key={i}
                        className="xmas-flake"
                        style={{
                            left: `${(i * 4.6) % 100}%`,
                            animationDelay: `${(i % 9) * 0.45}s`,
                            animationDuration: `${8 + (i % 6)}s`,
                        }}
                    />
                ))}
            </div>

            <Image
                src="/christmas/garland.png"
                alt=""
                width={1100}
                height={296}
                className="pointer-events-none absolute top-[148px] max-sm:top-[164px] left-1/2 -translate-x-1/2 w-[min(560px,78vw)] h-auto object-contain z-[2] drop-shadow-md"
                priority
            />
            <Image
                src="/christmas/ornaments.png"
                alt=""
                width={320}
                height={246}
                className="xmas-swing pointer-events-none absolute top-[148px] max-sm:top-[164px] right-[-8px] lg:right-4 w-[120px] sm:w-[160px] lg:w-[190px] h-auto z-[3] drop-shadow-lg max-sm:opacity-80"
                priority
            />
            <Image
                src="/christmas/holly.png"
                alt=""
                width={160}
                height={166}
                className="xmas-float pointer-events-none absolute top-[152px] left-2 sm:left-4 w-[56px] sm:w-[72px] h-auto z-[3] drop-shadow-md max-sm:hidden"
            />
            <Image
                src="/christmas/gifts.png"
                alt=""
                width={210}
                height={275}
                className="pointer-events-none absolute bottom-0 left-0 w-[88px] sm:w-[120px] lg:w-[140px] h-auto z-[3] drop-shadow-xl"
            />
            <Image
                src="/christmas/snowflakes.png"
                alt=""
                width={180}
                height={174}
                className="xmas-twinkle pointer-events-none absolute bottom-[18%] right-[38%] w-[90px] sm:w-[130px] h-auto z-[3] opacity-80 max-md:hidden"
            />
            <Image
                src="/christmas/books.png"
                alt=""
                width={220}
                height={248}
                className="xmas-float pointer-events-none absolute bottom-4 right-2 lg:right-6 w-[120px] lg:w-[170px] h-auto z-[3] drop-shadow-xl max-md:hidden"
            />

            <div className="max-w-[1140px] mx-auto mb-24 relative z-10 w-full min-w-0 flex gap-12 items-start max-sm:flex-col max-sm:mb-12 max-sm:px-6">

                {/* Left Column: Content */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-2 w-full min-w-0"
                >
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#C41E3A] text-white px-4 py-1.5 shadow-lg shadow-[#C41E3A]/25">
                        <span className="text-[11px] sm:text-xs font-poppins tracking-wide">Christmas Publishing Sale</span>
                        <span className="rounded-full bg-[#F5D76E] text-[#0F3D24] text-[11px] sm:text-xs font-bold px-2 py-0.5">60% OFF</span>
                    </div>
                    <h1 className="text-[60px] font-syne font-semibold leading-[1.1] text-[#165B33] max-sm:text-[40px] break-words">
                        <span className="font-shaded font-[300] text-[#C41E3A] mr-3 text-[56px] max-sm:text-[42px]">Trusted</span> Partner for Self-Publishing Success
                    </h1>

                    <p className="text-[#1F1F1F] font-poppins text-sm leading-relaxed max-w-lg max-sm:text-[14px]">
                        This Christmas, gift your story to the world. We help authors transform manuscripts into professionally published books by managing editing, design, publishing, and distribution - so you can focus on your story while we handle the rest.
                    </p>

                    {/* Badges Placeholder */}
                    <div className="flex gap-2 sm:gap-4 items-center py-2 max-w-full">
                        {badges.map((badge, i) => (
                            <Image
                                key={i}
                                src={badge}
                                alt="Badge"
                                width={80}
                                height={80}
                                className={`h-auto w-[48px] sm:w-[60px] md:w-20 object-contain shrink-0 ${i === 1 ? "md:w-[70px]" : ""}`}
                                priority={i === 0}
                                quality={80}
                            />
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <PhoneButtons variant="christmasGreen" />
                        <Button
                            variant="christmas"
                            className="max-sm:text-[14px] max-sm:px-4"
                            onClick={openZendeskChat}
                        >
                            Chat Now
                        </Button>
                    </div>
                </motion.div>

                {/* Right Column: form */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="flex flex-col items-center lg:items-end w-full min-w-0 mt-4"
                >
                    <div className="w-full max-w-md relative rounded-2xl border border-[#C41E3A]/20 bg-white/80 backdrop-blur-sm p-6 sm:p-7 shadow-[0_20px_50px_rgba(196,30,58,0.12)]">
                        <Image
                            src="/christmas/holly.png"
                            alt=""
                            width={72}
                            height={75}
                            className="pointer-events-none absolute -top-6 -right-4 w-14 h-auto drop-shadow-md"
                        />
                        <div className="text-center mb-6">
                            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C41E3A] font-poppins font-semibold mb-1">Holiday Special</p>
                            <h2 className="text-2xl font-syne font-bold text-[#165B33] max-sm:text-[24px]">Talk to a Publishing Expert</h2>
                            <p className="text-lg font-syne text-black max-sm:text-[14px]">Claim your 60% Christmas discount today</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                name="name"
                                type="text"
                                required
                                placeholder="Name"
                                className="w-full h-14 px-6 bg-white border border-[#C41E3A]/30 focus:outline-none focus:border-[#165B33] focus:ring-1 focus:ring-[#165B33] transition-all font-poppins"
                            />
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="Email"
                                className="w-full h-14 px-6 bg-white border border-[#C41E3A]/30 focus:outline-none focus:border-[#165B33] focus:ring-1 focus:ring-[#165B33] transition-all font-poppins"
                            />
                            <input
                                name="phone"
                                type="tel"
                                required
                                placeholder="Phone Number"
                                className="w-full h-14 px-6 bg-white border border-[#C41E3A]/30 focus:outline-none focus:border-[#165B33] focus:ring-1 focus:ring-[#165B33] transition-all font-poppins"
                            />
                            <textarea
                                name="message"
                                required
                                placeholder="Write A Message"
                                className="w-full h-32 px-6 py-4 bg-white border border-[#C41E3A]/30 focus:outline-none focus:border-[#165B33] focus:ring-1 focus:ring-[#165B33] transition-all resize-none font-poppins"
                            />

                            {status.message && (
                                <p className={`text-center text-sm ${status.success ? 'text-green-600' : 'text-red-600'}`}>
                                    {status.message}
                                </p>
                            )}

                            <div className="flex justify-center pt-4">
                                <Button
                                    variant="christmas"
                                    className="max-sm:text-[14px] max-sm:px-8"
                                    disabled={status.submitting}
                                >
                                    {status.submitting ? "Submitting..." : "Submit"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
