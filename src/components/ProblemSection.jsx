"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Clock, Users, Hourglass } from "lucide-react";

const problems = [
    { icon: Clock, text: "Long waiting times" },
    { icon: AlertTriangle, text: "Zero queue transparency" },
    { icon: Users, text: "Crowd mismanagement" },
    { icon: Hourglass, text: "Massive time wastage" },
];

const stats = [
    { value: "30–90", unit: "min", label: "Average wait per visit" },
    { value: "500+", unit: "daily", label: "People served at govt offices" },
];

export default function ProblemSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="problem"
            ref={ref}
            className="relative flex flex-col items-center justify-center text-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "120px" }}
        >
            {/* Layer 1 — Section Title */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                style={{
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    fontSize: "12px",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    opacity: 0.6,
                    color: "#c9b8a0",
                }}
            >
                The Problem
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-heading"
                style={{
                    fontSize: "clamp(2rem, 4vw, 3.2rem)",
                    lineHeight: 1.2,
                    marginTop: "12px",
                    marginBottom: "12px",
                }}
            >
                The Problem with{" "}
                <span className="text-gold-gradient">Physical Queues</span>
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
                    marginBottom: "40px",
                    maxWidth: "500px",
                }}
            >
                Millions lose hours daily. The system is broken.
            </motion.p>

            {/* Layer 2 — Problem Pills */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "18px",
                    flexWrap: "wrap",
                    marginBottom: "50px",
                    maxWidth: "900px",
                }}
            >
                {problems.map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                            style={{
                                height: "56px",
                                padding: "0 22px",
                                borderRadius: "30px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                cursor: "default",
                                transition: "all 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = "rgba(167,139,113,0.25)";
                                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                            }}
                        >
                            <div
                                style={{
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "10px",
                                    background: "rgba(167,139,113,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                <Icon className="w-4 h-4 text-[#c9b8a0]" />
                            </div>
                            <span
                                style={{
                                    fontFamily: "var(--font-inter), Inter, sans-serif",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    color: "rgba(255,255,255,0.8)",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {item.text}
                            </span>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Layer 3 — Statistics Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(280px, 420px))",
                    gap: "40px",
                    justifyContent: "center",
                    marginTop: "30px",
                    width: "100%",
                    maxWidth: "900px",
                }}
            >
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                        className="cursor-default group"
                        style={{
                            padding: "36px",
                            borderRadius: "24px",
                            background: "rgba(255,255,255,0.03)",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            textAlign: "center",
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.03)";
                            e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                            e.currentTarget.style.boxShadow = "0 0 60px rgba(167,139,113,0.25)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                            e.currentTarget.style.boxShadow = "none";
                        }}
                    >
                        <div
                            style={{
                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                fontSize: "52px",
                                fontWeight: 700,
                                lineHeight: 1,
                                background: "linear-gradient(135deg, #fff, var(--gold-light))",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            {stat.value}
                            <span
                                style={{
                                    fontSize: "22px",
                                    marginLeft: "6px",
                                    fontWeight: 500,
                                }}
                            >
                                {stat.unit}
                            </span>
                        </div>
                        <p
                            style={{
                                fontFamily: "var(--font-inter), Inter, sans-serif",
                                fontSize: "14px",
                                color: "rgba(255,255,255,0.4)",
                                marginTop: "12px",
                            }}
                        >
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
