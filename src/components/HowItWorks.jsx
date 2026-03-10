"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Ticket, MapPin, Bell, CheckCircle } from "lucide-react";

const steps = [
    {
        num: "01",
        icon: Ticket,
        title: "Take a Digital Token",
        desc: "Scan a QR code, use the app, or grab a token from a kiosk.",
    },
    {
        num: "02",
        icon: MapPin,
        title: "Track Your Position",
        desc: "See live queue position and estimated wait time in real-time.",
    },
    {
        num: "03",
        icon: Bell,
        title: "Get Notified",
        desc: "Receive a push alert when your turn is approaching.",
    },
    {
        num: "04",
        icon: CheckCircle,
        title: "Arrive on Time",
        desc: "Walk in right when it's your turn. Zero waiting in line.",
    },
];

export default function HowItWorks() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="how-it-works"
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
                        How It Works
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
                        Four Simple <span className="text-gold-gradient">Steps</span>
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
                            maxWidth: "420px",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    >
                        From token to entry in four simple steps.
                    </motion.p>
                </div>

                {/* Steps Grid — 4 columns */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "24px",
                        position: "relative",
                    }}
                >
                    {/* Connecting line behind cards */}
                    <div
                        style={{
                            position: "absolute",
                            top: "60px",
                            left: "12.5%",
                            right: "12.5%",
                            height: "1px",
                            background: "linear-gradient(90deg, transparent, rgba(167,139,113,0.25), rgba(167,139,113,0.25), transparent)",
                            zIndex: 0,
                        }}
                    />

                    {steps.map((step, i) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.3 + i * 0.12,
                                    ease: [0.25, 0.46, 0.45, 0.94],
                                }}
                                className="group cursor-default"
                                style={{
                                    position: "relative",
                                    zIndex: 1,
                                    padding: "32px 24px",
                                    borderRadius: "22px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    textAlign: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "16px",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                                    e.currentTarget.style.boxShadow = "0 0 50px rgba(167,139,113,0.2)";
                                    e.currentTarget.style.transform = "translateY(-6px)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                    e.currentTarget.style.boxShadow = "none";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                {/* Step number */}
                                <div
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        letterSpacing: "0.1em",
                                        color: "#a78b71",
                                        marginBottom: "4px",
                                    }}
                                >
                                    STEP {step.num}
                                </div>

                                {/* Icon container */}
                                <div
                                    className="group-hover:scale-110 transition-transform duration-300"
                                    style={{
                                        width: "56px",
                                        height: "56px",
                                        borderRadius: "16px",
                                        background: "rgba(167,139,113,0.12)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Icon className="w-6 h-6 text-[#c9b8a0]" />
                                </div>

                                {/* Title */}
                                <h3
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        color: "rgba(255,255,255,0.9)",
                                    }}
                                >
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontSize: "13px",
                                        color: "rgba(255,255,255,0.4)",
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {step.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
