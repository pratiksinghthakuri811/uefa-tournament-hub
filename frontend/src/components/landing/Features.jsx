import { BarChart3, HelpCircle, ShieldCheck, Trophy } from "lucide-react";
import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Trophy,
    title: "Club Trophy Rankings",
    description:
      "Track Europe's most decorated clubs from Real Madrid's 15 crowns to AC Milan, Bayern, Liverpool, and Porto.",
  },
  {
    icon: BarChart3,
    title: "Golden Boot Projections",
    description:
      "Follow live goal-per-90 probabilities, all-time scoring milestones, and knockout-round top scorer races.",
  },
  {
    icon: HelpCircle,
    title: "Matchday Trivia & Badges",
    description:
      "Test your Champions League memory with 5-question matchday quizzes and build your supporter streak.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Fan Sessions",
    description:
      "Accounts are protected with bcrypt password hashing and HTTP-only JWT cookies backed by PostgreSQL.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
            Platform Features
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything a Champions League fan needs
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Built with clean tournament data, fast navigation, and secure fan
            authentication across desktop and mobile.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
