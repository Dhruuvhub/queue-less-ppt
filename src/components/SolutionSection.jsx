"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { QrCode, Bell, Clock, Smartphone, Zap, Shield, BarChart3 } from "lucide-react";

const features = [
    {
        icon: Smartphone,
        title: "Digital Token System",
        desc: "Get your queue position instantly via app or kiosk.",
    },
    {
        icon: BarChart3,
        title: "Real-Time Tracking",
        desc: "Live updates on queue movement and wait time.",
    },
    {
        icon: Bell,
        title: "Smart Notifications",
        desc: "Alerts when your turn is approaching.",
    },
    {
        icon: Shield,
        title: "Verified & Secure",
        desc: "OTP-based verification prevents misuse.",
    },
];

export default function SolutionSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="solution"
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "120px" }}
        >
            <div style={{ maxWidth: "1100px", margin: "auto", width: "100%" }}>

                {/* Section Intro — centered */}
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
                        The Solution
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
                        Introducing{" "}
                        <span className="text-gold-gradient">QueueLess</span>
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
                            marginBottom: "70px",
                            maxWidth: "500px",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    >
                        Digital tokens. Real-time tracking. Zero waiting.
                    </motion.p>
                </div>

                {/* Two-column layout: Phone left, Features right */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "80px",
                        alignItems: "center",
                    }}
                >
                    {/* LEFT — Phone Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                        style={{ display: "flex", justifyContent: "center" }}
                    >
                        <div style={{ maxWidth: "320px", width: "100%" }}>
                            <div
                                style={{
                                    borderRadius: "44px",
                                    padding: "14px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    boxShadow: "0 0 100px rgba(167,139,113,0.15)",
                                    position: "relative",
                                }}
                            >
                                {/* Phone notch */}
                                <div
                                    style={{
                                        position: "absolute",
                                        top: "14px",
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                        width: "80px",
                                        height: "22px",
                                        background: "#000",
                                        borderRadius: "9999px",
                                        zIndex: 10,
                                    }}
                                />

                                {/* Screen */}
                                <div style={{ borderRadius: "34px", overflow: "hidden", background: "#111" }}>
                                    {/* Status bar */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: "12px 20px",
                                        }}
                                    >
                                        <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>9:41</span>
                                        <div style={{ display: "flex", gap: "4px" }}>
                                            <div style={{ width: "14px", height: "7px", borderRadius: "3px", background: "rgba(255,255,255,0.3)" }} />
                                            <div style={{ width: "4px", height: "7px", borderRadius: "3px", background: "rgba(255,255,255,0.2)" }} />
                                        </div>
                                    </div>

                                    {/* App content */}
                                    <div style={{ padding: "4px 20px 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                                        <div style={{ textAlign: "center" }}>
                                            <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>QueueLess</h3>
                                            <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>Your Digital Queue</p>
                                        </div>

                                        {/* Token card */}
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                            transition={{ duration: 0.6, delay: 0.6 }}
                                            style={{
                                                background: "linear-gradient(135deg, rgba(167,139,113,0.2), rgba(167,139,113,0.05))",
                                                borderRadius: "16px",
                                                padding: "18px",
                                                border: "1px solid rgba(167,139,113,0.2)",
                                            }}
                                        >
                                            <div style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.15em", color: "#c9b8a0", marginBottom: "6px" }}>
                                                Your Token
                                            </div>
                                            <div style={{ fontSize: "40px", fontWeight: 700, color: "#fff", lineHeight: 1 }}>A-024</div>
                                            <div style={{ marginTop: "14px", display: "flex", justifyContent: "space-between" }}>
                                                <div>
                                                    <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.4)" }}>Now Serving</div>
                                                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#c9b8a0" }}>A-018</div>
                                                </div>
                                                <div style={{ textAlign: "right" }}>
                                                    <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.4)" }}>Wait Time</div>
                                                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>~12 min</div>
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Progress bar */}
                                        <div>
                                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "rgba(255,255,255,0.4)", marginBottom: "6px" }}>
                                                <span>Queue Progress</span>
                                                <span>6 ahead</span>
                                            </div>
                                            <div style={{ width: "100%", height: "5px", background: "rgba(255,255,255,0.1)", borderRadius: "9999px", overflow: "hidden" }}>
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={isInView ? { width: "72%" } : {}}
                                                    transition={{ duration: 1.5, delay: 0.8 }}
                                                    style={{
                                                        height: "100%",
                                                        background: "linear-gradient(90deg, #a78b71, #c9b8a0)",
                                                        borderRadius: "9999px",
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Quick actions */}
                                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
                                            {[
                                                { icon: QrCode, label: "QR Code" },
                                                { icon: Bell, label: "Alerts" },
                                                { icon: Clock, label: "History" },
                                            ].map((item, i) => {
                                                const Icon = item.icon;
                                                return (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                                        transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                                                        style={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            gap: "4px",
                                                            padding: "10px",
                                                            borderRadius: "12px",
                                                            background: "rgba(255,255,255,0.05)",
                                                        }}
                                                    >
                                                        <Icon style={{ width: "14px", height: "14px", color: "#c9b8a0" }} />
                                                        <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.4)" }}>{item.label}</span>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT — Feature Cards */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {features.map((feat, i) => {
                            const Icon = feat.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 40 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.4 + i * 0.12,
                                        ease: [0.25, 0.46, 0.45, 0.94],
                                    }}
                                    className="group cursor-default"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "18px",
                                        padding: "22px 24px",
                                        borderRadius: "20px",
                                        background: "rgba(255,255,255,0.03)",
                                        border: "1px solid rgba(255,255,255,0.08)",
                                        backdropFilter: "blur(10px)",
                                        WebkitBackdropFilter: "blur(10px)",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                                        e.currentTarget.style.boxShadow = "0 0 40px rgba(167,139,113,0.15)";
                                        e.currentTarget.style.transform = "translateX(8px)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                        e.currentTarget.style.boxShadow = "none";
                                        e.currentTarget.style.transform = "translateX(0)";
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "48px",
                                            height: "48px",
                                            borderRadius: "14px",
                                            background: "rgba(167,139,113,0.12)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <Icon className="w-5 h-5 text-[#c9b8a0]" />
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                                fontWeight: 600,
                                                fontSize: "15px",
                                                color: "rgba(255,255,255,0.9)",
                                                marginBottom: "4px",
                                            }}
                                        >
                                            {feat.title}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                                fontSize: "13px",
                                                color: "rgba(255,255,255,0.4)",
                                                lineHeight: 1.4,
                                            }}
                                        >
                                            {feat.desc}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
