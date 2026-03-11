"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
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

const CARD_W = 240;
const CARD_GAP = 28;

export default function HowItWorks() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    // currentStep: how many cards have been dealt out (1 = only step 1)
    const [currentStep, setCurrentStep] = useState(1);

    const handleDeckClick = () => {
        if (currentStep < steps.length) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    // Total width of the dealt row so far
    const rowWidth = currentStep * CARD_W + (currentStep - 1) * CARD_GAP;
    // Starting X so the row is centered
    const startX = -rowWidth / 2 + CARD_W / 2;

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

                {/* ───── Card stage ───── */}
                <div
                    onClick={currentStep < steps.length ? handleDeckClick : undefined}
                    style={{
                        position: "relative",
                        height: "260px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        cursor: currentStep < steps.length ? "pointer" : "default",
                    }}
                >
                    {steps.map((step, i) => {
                        const Icon = step.icon;
                        const isDealt = i < currentStep;
                        const isInDeck = !isDealt;
                        // position in the remaining deck (0 = top)
                        const deckPos = i - currentStep;

                        /* ── dealt position: spread in a centered row ── */
                        const dealtX = startX + i * (CARD_W + CARD_GAP);

                        /* ── deck position: stacked behind the last dealt card with subtle offsets ── */
                        const deckStackX = startX + (currentStep - 1) * (CARD_W + CARD_GAP);

                        const targetX = isDealt ? dealtX : deckStackX + deckPos * 4;
                        const targetY = isDealt ? 0 : deckPos * 5;
                        const targetScale = isDealt ? 1 : 1 - deckPos * 0.03;
                        const zIndex = isDealt ? 10 + i : 5 - deckPos;

                        return (
                            <motion.div
                                key={step.num}
                                className="cursor-default"
                                initial={{ x: 0, y: 20, opacity: 0, scale: 0.9 }}
                                animate={{
                                    x: targetX,
                                    y: targetY,
                                    opacity: 1,
                                    scale: targetScale,
                                }}
                                transition={{
                                    duration: 0.7,
                                    ease: [0.4, 0, 0.2, 1],
                                }}
                                whileHover={isDealt ? { y: -8 } : deckPos === 0 ? { y: targetY - 6 } : {}}
                                style={{
                                    pointerEvents: "none",
                                    position: "absolute",
                                    width: `${CARD_W}px`,
                                    minHeight: "220px",
                                    borderRadius: "22px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: `1px solid ${isDealt ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.06)"}`,
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    boxShadow: isInDeck
                                        ? "0 20px 40px rgba(0,0,0,0.45)"
                                        : "none",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: "12px",
                                    textAlign: "center",
                                    padding: "24px 20px",
                                    zIndex,
                                    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                                    filter: isInDeck && deckPos > 0 ? `blur(${deckPos * 1.5}px)` : "none",
                                }}
                                onMouseEnter={(e) => {
                                    if (isDealt) {
                                        e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                                        e.currentTarget.style.boxShadow = "0 0 50px rgba(167,139,113,0.25)";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (isDealt) {
                                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                        e.currentTarget.style.boxShadow = "none";
                                    }
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        letterSpacing: "0.1em",
                                        color: "#a78b71",
                                    }}
                                >
                                    STEP {step.num}
                                </div>
                                <div
                                    style={{
                                        width: "48px",
                                        height: "48px",
                                        borderRadius: "14px",
                                        background: "rgba(167,139,113,0.12)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Icon style={{ width: "22px", height: "22px", color: "#c9b8a0" }} />
                                </div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontWeight: 600,
                                        fontSize: "15px",
                                        color: "rgba(255,255,255,0.9)",
                                    }}
                                >
                                    {step.title}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-inter), Inter, sans-serif",
                                        fontSize: "12px",
                                        color: "rgba(255,255,255,0.4)",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {isDealt ? step.desc : isInDeck && deckPos === 0 ? "Click to reveal →" : ""}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
