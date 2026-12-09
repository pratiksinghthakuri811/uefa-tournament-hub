import Container from "../layout/Container";

const steps = [
  {
    title: "Create your fan account",
    text: "Pick your display name, favorite Champions League club, and set a secure password in under a minute.",
  },
  {
    title: "Sign in with protected sessions",
    text: "Authenticate through our Express & PostgreSQL API with HTTP-only JWT cookies.",
  },
  {
    title: "Track stats & matchday trivia",
    text: "Access your saved Golden Boot picks, club trophy rankings, and quiz streaks from any device.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Kick off in three steps
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-ucl-border bg-ucl-surface p-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ucl-gold text-base font-extrabold text-ucl-bg">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
