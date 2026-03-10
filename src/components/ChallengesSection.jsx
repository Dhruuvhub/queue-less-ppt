"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Smartphone,
    Wifi,
    Clock,
    DollarSign,
    ServerCrash,
    BookOpen,
    ShieldAlert,
    MonitorSmartphone,
    MessageCircle,
    Timer,
    CreditCard,
    Cloud,
    Mic,
    Phone,
} from "lucide-react";

const pairs = [
    {
        challenge: { icon: Smartphone, title: "Smartphone Access", desc: "Not everyone has one" },
        solution: { icon: MonitorSmartphone, title: "Self-Service Kiosks", desc: "Physical fallback option" },
    },
    {
        challenge: { icon: Wifi, title: "Internet Issues", desc: "Unreliable connectivity" },
        solution: { icon: MessageCircle, title: "SMS Backup", desc: "Updates without internet" },
    },
    {
        challenge: { icon: Clock, title: "Late Arrivals", desc: "Missed token windows" },
        solution: { icon: Timer, title: "Grace Period", desc: "5-minute buffer window" },
    },
    {
        challenge: { icon: DollarSign, title: "Setup Cost", desc: "Initial hardware investment" },
        solution: { icon: CreditCard, title: "Affordable Plans", desc: "Flexible subscription tiers" },
    },
    {
        challenge: { icon: ServerCrash, title: "Technical Failures", desc: "Server or app crashes" },
        solution: { icon: Cloud, title: "Cloud Redundancy", desc: "99.9% uptime guarantee" },
    },
    {
        challenge: { icon: BookOpen, title: "Digital Illiteracy", desc: "Users unfamiliar with tech" },
        solution: { icon: Mic, title: "Voice-Assisted UI", desc: "Audio commands and feedback" },
    },
    {
        challenge: { icon: ShieldAlert, title: "Queue Manipulation", desc: "Bad actors gaming system" },
        solution: { icon: Phone, title: "Phone Verification", desc: "OTP-based token control" },
    },
];

export default function ChallengesSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="challenges"
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "120px" }}
        >
            <div style={{ maxWidth: "1100px", margin: "auto", width: "100%" }}>

                {/* Section Intro */}
                <div style={{ textAlign: "center" }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "12px",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            opacity: 0.65,
                            color: "#c9b8a0",
                            marginBottom: "14px",
                        }}
                    >
                        Challenges & Solutions
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="font-heading"
                        style={{
                            fontSize: "clamp(2rem, 4vw, 3.2rem)",
                            lineHeight: 1.2,
                            marginBottom: "14px",
                        }}
                    >
                        Every Challenge Has a{" "}
                        <span className="text-gold-gradient">Solution</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "16px",
                            opacity: 0.5,
                            color: "#ffffff",
                            marginBottom: "60px",
                            maxWidth: "500px",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    >
                        No solution is perfect. Here's how we address every obstacle.
                    </motion.p>
                </div>

                {/* Challenge → Solution Rows */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {/* Column headers */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 40px 1fr",
                            gap: "0",
                            alignItems: "center",
                            marginBottom: "8px",
                            padding: "0 28px",
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                fontSize: "11px",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase",
                                color: "rgba(239,68,68,0.5)",
                                fontWeight: 600,
                            }}
                        >
                            Challenge
                        </span>
                        <span />
                        <span
                            style={{
                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                fontSize: "11px",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase",
                                color: "rgba(52,211,153,0.5)",
                                fontWeight: 600,
                            }}
                        >
                            Solution
                        </span>
                    </div>

                    {pairs.map((pair, i) => {
                        const CIcon = pair.challenge.icon;
                        const SIcon = pair.solution.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 40px 1fr",
                                    gap: "0",
                                    alignItems: "center",
                                    padding: "20px 28px",
                                    borderRadius: "18px",
                                    background: "rgba(255,255,255,0.02)",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    transition: "all 0.3s ease",
                                    cursor: "default",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(167,139,113,0.2)";
                                    e.currentTarget.style.background = "rgba(255,255,255,0.035)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                                    e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                                }}
                            >
                                {/* Challenge side */}
                                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                                    <div
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "12px",
                                            background: "rgba(239,68,68,0.08)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <CIcon style={{ width: "18px", height: "18px", color: "rgba(239,68,68,0.6)" }} />
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontWeight: 600, fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>
                                            {pair.challenge.title}
                                        </div>
                                        <div style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>
                                            {pair.challenge.desc}
                                        </div>
                                    </div>
                                </div>

                                {/* Arrow */}
                                <div style={{ textAlign: "center", color: "rgba(167,139,113,0.4)", fontSize: "16px" }}>→</div>

                                {/* Solution side */}
                                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                                    <div
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            borderRadius: "12px",
                                            background: "rgba(52,211,153,0.08)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <SIcon style={{ width: "18px", height: "18px", color: "rgba(52,211,153,0.6)" }} />
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontWeight: 600, fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>
                                            {pair.solution.title}
                                        </div>
                                        <div style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>
                                            {pair.solution.desc}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
