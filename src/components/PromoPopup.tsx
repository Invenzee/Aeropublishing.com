"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";
import { sendEmail } from "@/app/actions/email";
import { getFormTrackingPayload } from "@/lib/tracking";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function PromoPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            const hasSeenPopup = sessionStorage.getItem("hasSeenXmasPromoPopup");
            if (!hasSeenPopup) {
                setIsOpen(true);
            }
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => {
        setIsOpen(false);
        sessionStorage.setItem("hasSeenXmasPromoPopup", "true");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            genre: formData.get("genre"),
            pages: formData.get("pages"),
            formType: "Christmas Promo Popup Form"
        };

        try {
            const result = await sendEmail({ ...data, ...getFormTrackingPayload() });
            if (result.success) {
                closePopup();
                router.push("/thank-you");
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closePopup}
                        className="absolute inset-0 bg-[#0F3D24]/40 backdrop-blur-sm"
                    />

                    {/* Popup Container */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-[900px] bg-[#FFF8F0] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[400px] border border-[#C41E3A]/20"
                    >
                        <div className="xmas-candy-bar absolute top-0 left-0 right-0 z-20" aria-hidden />

                        <Image
                            src="/christmas/holly.png"
                            alt=""
                            width={88}
                            height={92}
                            className="pointer-events-none absolute -top-3 -right-2 w-14 h-auto z-20 drop-shadow-md max-sm:w-11"
                        />

                        {/* Left Side: Brand Promo with Image */}
                        <div className="w-full md:w-[50%] bg-[#165B33] text-white flex flex-col justify-between relative overflow-hidden max-sm:hidden min-h-[420px]">
                            <Image
                                src="/christmas/popup-scene.jpg"
                                alt="Christmas book cover"
                                fill
                                className="w-full h-full object-cover object-center"
                                sizes="(max-width: 768px) 400px, 450px"
                                quality={80}
                                priority={true}
                                fetchPriority="high"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#3B0A12]/70 via-transparent to-black/10" />
                            <div className="relative z-10 mt-auto p-6">
                                <div className="inline-flex flex-col items-start gap-1 rounded-2xl bg-[#C41E3A] text-white px-5 py-3 shadow-xl">
                                    <span className="text-[11px] uppercase tracking-[0.2em] font-poppins">Christmas Sale</span>
                                    <span className="text-4xl font-syne font-bold leading-none">60% OFF</span>
                                </div>
                                <p className="mt-3 text-sm font-poppins text-white/95 max-w-[280px] drop-shadow">
                                    Publish your book this holiday season at our biggest discount of the year.
                                </p>
                            </div>
                        </div>

                        {/* Right Side: Form */}
                        <div className="w-full md:w-[50%] bg-[#FFF8F0] p-4 md:p-10 text-black relative">
                            <button
                                onClick={closePopup}
                                className="absolute top-4 right-4 text-[#C41E3A]/70 hover:text-[#C41E3A] transition-colors p-2 cursor-pointer z-10"
                                aria-label="Close popup"
                            >
                                <X size={24} />
                            </button>

                            <div className="max-w-md mx-auto">
                                <div className="mb-8">
                                    <div className="sm:hidden inline-flex items-center gap-2 rounded-full bg-[#C41E3A] text-white px-3 py-1 mb-3">
                                        <span className="text-[10px] uppercase tracking-wide font-poppins">Christmas Sale</span>
                                        <span className="text-xs font-bold text-[#F5D76E]">60% OFF</span>
                                    </div>
                                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#C41E3A] font-poppins font-semibold mb-2">
                                        Holiday Publishing Offer
                                    </p>
                                    <h3 className="text-2xl md:text-3xl font-syne font-bold mb-3 text-[#165B33]">
                                        Ready to Publish <span className="text-[#C41E3A]">Your Book?</span>
                                    </h3>
                                    <p className="text-sm font-poppins text-black/60 leading-relaxed">
                                        Claim <span className="font-semibold text-[#C41E3A]">60% OFF</span> this Christmas. Whether it&apos;s your first book or your next bestseller, our team will handle editing, design, and publishing for you.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        placeholder="Your Full Name*"
                                        className="w-full h-12 px-5 bg-white border border-[#C41E3A]/20 rounded-xl focus:outline-none focus:border-[#165B33] transition-all text-sm font-poppins"
                                        autoComplete="name"
                                    />
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="Email Address*"
                                        className="w-full h-12 px-5 bg-white border border-[#C41E3A]/20 rounded-xl focus:outline-none focus:border-[#165B33] transition-all text-sm font-poppins"
                                        autoComplete="email"
                                    />
                                    <input
                                        name="phone"
                                        type="tel"
                                        required
                                        placeholder="Phone Number*"
                                        className="w-full h-12 px-5 bg-white border border-[#C41E3A]/20 rounded-xl focus:outline-none focus:border-[#165B33] transition-all text-sm font-poppins"
                                        autoComplete="tel"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            name="genre"
                                            type="text"
                                            placeholder="Genre"
                                            className="w-full h-12 px-5 bg-white border border-[#C41E3A]/20 rounded-xl focus:outline-none focus:border-[#165B33] transition-all text-sm font-poppins"
                                        />
                                        <input
                                            name="pages"
                                            type="number"
                                            placeholder="No. of Pages"
                                            className="w-full h-12 px-5 bg-white border border-[#C41E3A]/20 rounded-xl focus:outline-none focus:border-[#165B33] transition-all text-sm font-poppins [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <Button
                                            variant="christmas"
                                            className="!text-md !font-bold rounded-xl shadow-lg shadow-[#C41E3A]/20 group"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? "Processing..." : "Claim 60% Off"}
                                        </Button>
                                    </div>

                                    <p className="text-[10px] text-center text-black/40 font-poppins mt-4">
                                        By clicking &quot;Claim 60% Off&quot;, you agree to our Terms and Privacy Policy.
                                    </p>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
