"use client";

import { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const sectionIds = [
    "hero",
    "network",
    "problem",
    "users",
    "solution",
    "swot",
    "sdg",
    "how-it-works",
    "features",
    "challenges",
    "security",
];

export default function PageSlideNav() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const vh = window.innerHeight;

            // Find which section is currently in view
            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const el = document.getElementById(sectionIds[i]);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= vh * 0.5) {
                        setCurrentIndex(i);
                        break;
                    }
                }
            }

            // Hide near footer
            const docHeight = document.documentElement.scrollHeight;
            setIsVisible(scrollY + vh < docHeight - 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (index) => {
        const clampedIndex = Math.max(0, Math.min(index, sectionIds.length - 1));
        const el = document.getElementById(sectionIds[clampedIndex]);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    if (!isVisible) return null;

    const atTop = currentIndex === 0;
    const atBottom = currentIndex === sectionIds.length - 1;

    return (
        <div
            style={{
                position: "fixed",
                right: "28px",
                bottom: "36px",
                zIndex: 50,
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                alignItems: "center",
            }}
        >
            {/* Up arrow */}
            <button
                onClick={() => scrollTo(currentIndex - 1)}
                disabled={atTop}
                aria-label="Previous section"
                style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: atTop ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: atTop ? "default" : "pointer",
                    opacity: atTop ? 0.3 : 0.7,
                    transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                    if (!atTop) {
                        e.currentTarget.style.opacity = "1";
                        e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                        e.currentTarget.style.boxShadow = "0 0 20px rgba(167,139,113,0.15)";
                    }
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = atTop ? "0.3" : "0.7";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.boxShadow = "none";
                }}
            >
                <ChevronUp style={{ width: "18px", height: "18px", color: "#c9b8a0" }} />
            </button>

            {/* Section indicator dot */}
            <div
                style={{
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    color: "rgba(255,255,255,0.25)",
                    padding: "4px 0",
                }}
            >
                {currentIndex + 1}/{sectionIds.length}
            </div>

            {/* Down arrow */}
            <button
                onClick={() => scrollTo(currentIndex + 1)}
                disabled={atBottom}
                aria-label="Next section"
                style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: atBottom ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: atBottom ? "default" : "pointer",
                    opacity: atBottom ? 0.3 : 0.7,
                    transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                    if (!atBottom) {
                        e.currentTarget.style.opacity = "1";
                        e.currentTarget.style.borderColor = "rgba(167,139,113,0.3)";
                        e.currentTarget.style.boxShadow = "0 0 20px rgba(167,139,113,0.15)";
                    }
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = atBottom ? "0.3" : "0.7";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.boxShadow = "none";
                }}
            >
                <ChevronDown style={{ width: "18px", height: "18px", color: "#c9b8a0" }} />
            </button>
        </div>
    );
}
