"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MonitorSmartphone, MessageCircle, Timer, CreditCard, Cloud, Mic, Phone } from "lucide-react";

const solutions = [
    { icon: MonitorSmartphone, title: "Self-Service Kiosks", desc: "Physical fallback option", challenge: "Smartphone Access" },
    { icon: MessageCircle, title: "SMS Backup", desc: "Updates without internet", challenge: "Internet Issues" },
    { icon: Timer, title: "Grace Period", desc: "5-minute buffer window", challenge: "Late Arrivals" },
    { icon: CreditCard, title: "Affordable Plans", desc: "Flexible subscription tiers", challenge: "Setup Cost" },
    { icon: Cloud, title: "Cloud Redundancy", desc: "99.9% uptime guarantee", challenge: "Technical Failures" },
    { icon: Mic, title: "Voice-Assisted UI", desc: "Audio commands and feedback", challenge: "Digital Illiteracy" },
    { icon: Phone, title: "Phone Verification", desc: "OTP-based token control", challenge: "Queue Manipulation" },
];

export default function SolutionsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="solutions-to-challenges" className="section-padding relative" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="section-label text-center"
                >
                    Our Solutions
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="font-heading text-3xl lg:text-5xl mb-6 text-center"
                >
                    Every Challenge Has a{" "}
                    <span className="text-gold-gradient">Solution</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-white/40 max-w-xl mx-auto mb-16 text-sm lg:text-base text-center"
                >
                    Practical countermeasures for every obstacle.
                </motion.p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {solutions.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                                className="glass-card p-6 group cursor-default relative overflow-hidden"
                            >
                                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                                    <span className="text-[8px] uppercase tracking-wider text-white/30">
                                        → {item.challenge}
                                    </span>
                                </div>

                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                                    <Icon className="w-5 h-5 text-emerald-400/80" />
                                </div>
                                <h3 className="text-white font-semibold text-sm mb-1">
                                    {item.title}
                                </h3>
                                <p className="text-white/40 text-xs">
                                    {item.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
