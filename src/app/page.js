import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import TargetUsers from "@/components/TargetUsers";
import SolutionSection from "@/components/SolutionSection";
import SwotAnalysis from "@/components/SwotAnalysis";
import SdgImpact from "@/components/SdgImpact";
import HowItWorks from "@/components/HowItWorks";
import KeyFeatures from "@/components/KeyFeatures";
import ChallengesSection from "@/components/ChallengesSection";
import SecuritySection from "@/components/SecuritySection";
import FinalPitch from "@/components/FinalPitch";
import Footer from "@/components/Footer";
import PageSlideNav from "@/components/PageSlideNav";

export default function Home() {
  return (
    <main className="relative z-10">
      <PageSlideNav />
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <TargetUsers />
      <SolutionSection />
      <SwotAnalysis />
      <SdgImpact />
      <HowItWorks />
      <KeyFeatures />
      <ChallengesSection />
      <SecuritySection />
      <FinalPitch />
      <Footer />
    </main>
  );
}
