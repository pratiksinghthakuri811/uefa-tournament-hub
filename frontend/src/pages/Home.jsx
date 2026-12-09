import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import TrophyLeaders from "../components/landing/TrophyLeaders";
import HowItWorks from "../components/landing/HowItWorks";
import CallToAction from "../components/landing/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <TrophyLeaders />
      <HowItWorks />
      <CallToAction />
    </>
  );
}
