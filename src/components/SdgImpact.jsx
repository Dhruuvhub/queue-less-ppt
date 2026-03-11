"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const sdgData = [
    {
        num: "9",
        color: "#F36D25",
        title: "Industry, Innovation, and Infrastructure",
        desc: "QueueLess upgrades public service infrastructure through digital queue systems, improving efficiency and fostering technological innovation in everyday services.",
    },
    {
        num: "11",
        color: "#F99D26",
        title: "Sustainable Cities and Communities",
        desc: "Smart queue management reduces overcrowding and improves how citizens interact with urban services, contributing to more organized and efficient cities.",
    },
    {
        num: "3",
        color: "#4C9F38",
        title: "Good Health and Well-being",
        desc: "In hospitals and clinics, QueueLess reduces time spent in crowded waiting areas, lowering patient stress and helping prevent the spread of illnesses.",
    },
    {
        num: "12",
        color: "#BF8B2E",
        title: "Responsible Consumption and Production",
        desc: "By replacing paper tokens with digital systems, QueueLess reduces paper waste and promotes more sustainable resource use.",
    },
];

export default function SdgImpact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="sdg"
            ref={ref}
            className="relative flex flex-col items-center justify-center px-6 overflow-hidden"
            style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "80px" }}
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
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            opacity: 0.65,
                            color: "#c9b8a0",
                            marginBottom: "10px",
                        }}
                    >
                        Global Impact
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="font-heading"
                        style={{
                            fontSize: "clamp(2rem, 4vw, 3rem)",
                            lineHeight: 1.2,
                            marginBottom: "10px",
                        }}
                    >
                        QueueLess and the{" "}
                        <span className="text-gold-gradient">Sustainable Development Goals</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            fontFamily: "var(--font-inter), Inter, sans-serif",
                            fontSize: "16px",
                            opacity: 0.75,
                            color: "#ffffff",
                            marginBottom: "40px",
                            maxWidth: "560px",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    >
                        Smart queue systems can contribute to healthier, smarter, and more sustainable cities.
                    </motion.p>
                </div>

                {/* 2×2 SDG Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(320px, 1fr))",
                        gap: "24px",
                    }}
                >
                    {sdgData.map((sdg, i) => (
                        <motion.div
                            key={sdg.num}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.5,
                                delay: 0.3 + i * 0.12,
                                ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            className="cursor-default"
                            style={{
                                padding: "28px",
                                borderRadius: "24px",
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                transition: "all 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "scale(1.03)";
                                e.currentTarget.style.borderColor = "rgba(167,139,113,0.35)";
                                e.currentTarget.style.boxShadow = "0 0 60px rgba(167,139,113,0.25)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "scale(1)";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        >
                            {/* SDG Badge + Title */}
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "14px",
                                    marginBottom: "14px",
                                }}
                            >
                                {/* Colored SDG badge */}
                                <div
                                    style={{
                                        width: "44px",
                                        height: "44px",
                                        borderRadius: "12px",
                                        background: sdg.color,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        boxShadow: `0 0 20px ${sdg.color}44`,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "var(--font-inter), Inter, sans-serif",
                                            fontWeight: 800,
                                            fontSize: "16px",
                                            color: "#fff",
                                        }}
                                    >
                                        {sdg.num}
                                    </span>
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontFamily: "var(--font-inter), Inter, sans-serif",
                                            fontSize: "10px",
                                            fontWeight: 600,
                                            letterSpacing: "0.1em",
                                            textTransform: "uppercase",
                                            color: sdg.color,
                                            marginBottom: "2px",
                                        }}
                                    >
                                        SDG {sdg.num}
                                    </div>
                                    <h3
                                        style={{
                                            fontFamily: "var(--font-inter), Inter, sans-serif",
                                            fontWeight: 600,
                                            fontSize: "17px",
                                            color: "rgba(255,255,255,0.9)",
                                            margin: 0,
                                            lineHeight: 1.3,
                                        }}
                                    >
                                        {sdg.title}
                                    </h3>
                                </div>
                            </div>

                            {/* Description */}
                            <p
                                style={{
                                    fontFamily: "var(--font-inter), Inter, sans-serif",
                                    fontSize: "14px",
                                    color: "rgba(255,255,255,0.85)",
                                    lineHeight: 1.5,
                                    margin: 0,
                                }}
                            >
                                {sdg.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
