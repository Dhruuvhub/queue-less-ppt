import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal"],
});

export const metadata = {
  title: "QueueLess – Smart Digital Queue Management",
  description:
    "Replace physical queues with smart virtual tokens. Real-time tracking, mobile notifications, and seamless queue management.",
  keywords: [
    "queue management",
    "digital queue",
    "virtual token",
    "smart queue",
    "QueueLess",
  ],
};

import InteractiveWavesBackground from "@/components/InteractiveWavesBackground";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <InteractiveWavesBackground
          lineColor="rgba(167, 139, 113, 0.07)"
          backgroundColor="transparent"
          waveSpeedX={0.012}
          waveSpeedY={0.005}
          waveAmpX={28}
          waveAmpY={14}
          friction={0.92}
          tension={0.008}
          maxCursorMove={80}
          xGap={14}
          yGap={36}
        />
        {children}
      </body>
    </html>
  );
}
