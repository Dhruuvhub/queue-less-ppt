"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Phone, QrCode, MonitorDot } from "lucide-react";

const securityPoints = [
    { icon: Shield, title: "One Token Per Person", desc: "Prevents abuse and hoarding. Each user gets a single active token tied to their identity." },
    { icon: Phone, title: "Phone Verification", desc: "OTP-based identity check ensures only verified users can claim queue positions." },
    { icon: QrCode, title: "QR Validation", desc: "Unique QR codes are scanned at entry points to confirm token authenticity." },
    { icon: MonitorDot, title: "Admin Dashboard", desc: "Real-time monitoring, analytics, and alerts for queue administrators." },
];

export default function SecuritySection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="security"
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
                        Security & Fairness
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
                        Ensuring <span className="text-gold-gradient">Fair</span> Queue Access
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
                        Multi-layered security. No one games the system.
                    </motion.p>
                </div>

                {/* 2×2 Security Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "24px",
                        marginBottom: "40px",
                    }}
                >
                    {securityPoints.map((point, i) => {
                        const Icon = point.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                                className="cursor-default group"
                                style={{
                                    padding: "32px",
                                    borderRadius: "22px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: "20px",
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
                                        flexShrink: 0,
                                    }}
                                >
                                    <Icon className="w-6 h-6 text-[#c9b8a0]" />
                                </div>
                                <div>
                                    <h3
                                        style={{
                                            fontFamily: "var(--font-inter), Inter, sans-serif",
                                            fontWeight: 600,
                                            fontSize: "16px",
                                            color: "rgba(255,255,255,0.9)",
                                            marginBottom: "6px",
                                        }}
                                    >
                                        {point.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontFamily: "var(--font-inter), Inter, sans-serif",
                                            fontSize: "13px",
                                            color: "rgba(255,255,255,0.4)",
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        {point.desc}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Trust bar */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        padding: "16px",
                        borderRadius: "9999px",
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <Shield style={{ width: "14px", height: "14px", color: "#c9b8a0" }} />
                    <span
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "11px",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.3)",
                            fontWeight: 500,
                        }}
                    >
                        End-to-end encryption · Real-time monitoring · GDPR compliant
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
