"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Brain, Zap, Clock, ArrowRight } from "lucide-react";

const impactPoints = [
    { icon: Users, title: "Crowd Management", desc: "Orderly flow, zero chaos" },
    { icon: Brain, title: "Reduced Stress", desc: "No anxiety from waiting" },
    { icon: Zap, title: "Service Efficiency", desc: "Faster processing for all" },
    { icon: Clock, title: "Productive Time", desc: "Hours saved, not wasted" },
];

export default function FinalPitch() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "120px" }}
        >
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "600px",
                    height: "600px",
                    borderRadius: "50%",
                    background: "rgba(167,139,113,0.06)",
                    filter: "blur(120px)",
                    pointerEvents: "none",
                }}
            />

            <div style={{ maxWidth: "1000px", margin: "auto", width: "100%", position: "relative", zIndex: 1 }}>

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
                        The Vision
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="font-heading"
                        style={{
                            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                            lineHeight: 1.1,
                            marginBottom: "50px",
                            textShadow: "0 0 40px rgba(167,139,113,0.2)",
                        }}
                    >
                        <span className="text-gold-gradient">Reinventing</span>
                        <br />
                        Waiting
                    </motion.h2>
                </div>

                {/* Impact Grid — 4 columns */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "20px",
                        marginBottom: "60px",
                    }}
                >
                    {impactPoints.map((point, i) => {
                        const Icon = point.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                                className="cursor-default group"
                                style={{
                                    padding: "28px 20px",
                                    borderRadius: "20px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    textAlign: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "12px",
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
                                        width: "44px",
                                        height: "44px",
                                        borderRadius: "14px",
                                        background: "rgba(167,139,113,0.12)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Icon className="w-5 h-5 text-[#c9b8a0]" />
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontWeight: 600,
                                        fontSize: "14px",
                                        color: "rgba(255,255,255,0.85)",
                                    }}
                                >
                                    {point.title}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontSize: "12px",
                                        color: "rgba(255,255,255,0.4)",
                                    }}
                                >
                                    {point.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Closing quote */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    style={{
                        fontFamily: "var(--font-inter), Inter, sans-serif",
                        fontSize: "18px",
                        color: "rgba(255,255,255,0.45)",
                        fontStyle: "italic",
                        textAlign: "center",
                        maxWidth: "500px",
                        margin: "0 auto 40px",
                        lineHeight: 1.6,
                    }}
                >
                    &ldquo;Because your time should never be wasted in a line.&rdquo;
                </motion.p>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.9 }}
                    style={{ textAlign: "center" }}
                >
                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-3 px-10 py-4 bg-white text-black text-sm font-semibold rounded-full hover:bg-[#e8d5b7] transition-all duration-300 hover:scale-105"
                    >
                        Get Started with QueueLess
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
