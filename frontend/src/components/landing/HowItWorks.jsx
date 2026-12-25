import Container from "../layout/Container";

const steps = [
  {
    code: "STEP 01",
    title: "Register & pick your club",
    text: "Create a validated supporter profile with your favorite Champions League side and password rules.",
  },
  {
    code: "STEP 02",
    title: "Authenticate via JWT cookie",
    text: "Sign in with HTTP-only session cookies and role claims ('fan' or 'admin') issued by Express & PostgreSQL.",
  },
  {
    code: "STEP 03",
    title: "Browse or administer the hub",
    text: "Fans search clubs, track fixtures, and play trivia; admins run full CRUD and manage user roles.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 py-14 sm:py-16">
      <Container>
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              Access Architecture
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              From kick-off to role-based control
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.code}
              className="rounded-lg border border-ucl-border bg-ucl-surface p-5"
            >
              <p className="text-[11px] font-bold tracking-widest text-ucl-gold uppercase tabular-nums">
                {step.code}
              </p>
              <h3 className="mt-2 text-base font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
