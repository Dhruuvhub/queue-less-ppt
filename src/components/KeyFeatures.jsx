"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, BellRing, Timer, QrCode, MessageSquare, Monitor } from "lucide-react";

const features = [
    { icon: Activity, title: "Real-time Tracking", desc: "Live queue position updates" },
    { icon: BellRing, title: "Push Notifications", desc: "Alerted when turn approaches" },
    { icon: Timer, title: "Wait Time Estimate", desc: "AI-powered predictions" },
    { icon: QrCode, title: "QR Code Tokens", desc: "Scan to join instantly" },
    { icon: MessageSquare, title: "SMS Backup Alerts", desc: "No app? Get SMS updates" },
    { icon: Monitor, title: "Kiosk Generation", desc: "Self-service token kiosks" },
];

export default function KeyFeatures() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="features"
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
                        Key Features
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
                        Built for <span className="text-gold-gradient">Efficiency</span>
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
                            maxWidth: "420px",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    >
                        Every feature eliminates wasted time.
                    </motion.p>
                </div>

                {/* 3×2 Feature Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                    }}
                >
                    {features.map((feature, i) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                                className="cursor-default group"
                                style={{
                                    padding: "32px 28px",
                                    borderRadius: "22px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    textAlign: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "14px",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                                    e.currentTarget.style.boxShadow = "0 0 50px rgba(167,139,113,0.2)";
                                    e.currentTarget.style.transform = "translateY(-4px)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                    e.currentTarget.style.boxShadow = "none";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                <div
                                    className="group-hover:scale-110 transition-transform duration-300"
                                    style={{
                                        width: "52px",
                                        height: "52px",
                                        borderRadius: "16px",
                                        background: "rgba(167,139,113,0.12)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Icon className="w-6 h-6 text-[#c9b8a0]" />
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontWeight: 600,
                                        fontSize: "15px",
                                        color: "rgba(255,255,255,0.9)",
                                    }}
                                >
                                    {feature.title}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontSize: "13px",
                                        color: "rgba(255,255,255,0.4)",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {feature.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
