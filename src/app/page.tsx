import { SectionReveal } from "@/components/section-reveal";

const profile = {
  name: "Shahd Amer",
  role: "Frontend Developer",
  intro:
    "I build expressive, high-performance web experiences with strong UI fundamentals, thoughtful motion, and clean implementation.",
  location: "Based in Cairo and Berlin; available worldwide",
  email: "shahamer2002@gmail.com",
};

const featuredProjects = [
  {
    title: "Launch Story",
    category: "Marketing Experience",
    summary:
      "A narrative-driven landing page with bold typography, scroll choreography, and responsive interaction design.",
  },
  {
    title: "Commerce Flow",
    category: "Product UI",
    summary:
      "A polished storefront concept focused on hierarchy, conversion, and frictionless mobile interactions.",
  },
  {
    title: "Creative Dashboard",
    category: "Web App",
    summary:
      "A modular dashboard system with rich data views, reusable components, and motion that clarifies state changes.",
  },
];

const strengths = [
  "Modern React and Next.js architecture",
  "Responsive layouts that stay sharp on every screen",
  "Animation systems that support the story, not distract from it",
];

const principles = [
  "Design with intent, not just decoration",
  "Ship interfaces that feel fast and confident",
  "Balance visual polish with maintainable code",
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 text-white sm:px-8 lg:px-12">
      <header className="mb-16 flex flex-col gap-6 rounded-[2rem] border border-border bg-surface-strong px-6 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">
            Portfolio Starter
          </p>
          <h1 className="mt-2 text-xl font-semibold">{profile.name}</h1>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm text-white/80">
          <a className="rounded-full bg-accent-soft px-4 py-2" href="#projects">
            Projects
          </a>
          <a
            className="rounded-full border border-white/12 bg-white/3 px-4 py-2"
            href="#about"
          >
            About
          </a>
          <a
            className="rounded-full border border-white/12 bg-white/3 px-4 py-2"
            href="#contact"
          >
            Contact
          </a>
        </nav>
      </header>

      <SectionReveal className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <section className="rounded-[2rem] border border-white/10 bg-white/6 px-8 py-10 text-white shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
          <p className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-white/70">
            Next.js + Tailwind + Framer Motion
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.role} building memorable digital experiences.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              className="rounded-full bg-white px-6 py-3 font-medium text-black transition-transform duration-300 hover:-translate-y-0.5"
              href="#projects"
            >
              View projects
            </a>
            <a
              className="rounded-full border border-white/15 px-6 py-3 font-medium text-white transition-colors duration-300 hover:bg-white/8"
              href="#contact"
            >
              Start a conversation
            </a>
          </div>
        </section>

        <SectionReveal
          className="grid gap-4 md:grid-cols-3 lg:grid-cols-1"
          delay={0.15}
        >
          <div className="rounded-[1.75rem] border border-border bg-surface px-6 py-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">
              Location
            </p>
            <p className="mt-3 text-xl font-semibold">{profile.location}</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-surface px-6 py-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">
              Focus
            </p>
            <p className="mt-3 text-xl font-semibold">
              Product design feel with frontend precision
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-surface px-6 py-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">
              Stack
            </p>
            <p className="mt-3 text-xl font-semibold">
              React, Next.js, Tailwind, motion systems
            </p>
          </div>
        </SectionReveal>
      </SectionReveal>

      <SectionReveal className="mt-20" id="projects">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              Featured Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A structure that is ready for real case studies.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-white/60">
            Swap these placeholders with your own projects, screenshots, and
            links as you build out the portfolio.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <article
              key={project.title}
              className="group rounded-[1.75rem] border border-border bg-surface-strong p-6 shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.25em] text-white/45">
                  {project.category}
                </p>
                <span className="text-sm text-white/35">0{index + 1}</span>
              </div>
              <h3 className="mt-10 text-2xl font-semibold">{project.title}</h3>
              <p className="mt-4 text-base leading-7 text-white/60">
                {project.summary}
              </p>
            </article>
          ))}
        </div>
      </SectionReveal>

      <section
        id="about"
        className="mt-20 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <SectionReveal className="rounded-[1.75rem] border border-border bg-surface-strong p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-white/45">
            Strengths
          </p>
          <div className="mt-6 space-y-4">
            {strengths.map((strength) => (
              <div
                key={strength}
                className="rounded-2xl border border-white/8 bg-white/4 px-5 py-4"
              >
                <p className="text-lg font-medium">{strength}</p>
              </div>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal
          className="rounded-[1.75rem] border border-white/10 bg-white/6 p-8 text-white"
          delay={0.15}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-white/45">
            Principles
          </p>
          <div className="mt-6 space-y-6">
            {principles.map((principle) => (
              <div
                key={principle}
                className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0"
              >
                <p className="text-2xl font-semibold">{principle}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <SectionReveal
        className="mt-20 rounded-[2rem] border border-border bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03),rgba(255,255,255,0.06))] px-8 py-10"
        id="contact"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-white/45">
          Contact
        </p>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to turn this starter into your actual personal brand.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">
              Update the copy, plug in your project data, and start layering in
              the animation ideas you want to showcase.
            </p>
          </div>
          <a
            className="rounded-full bg-white px-6 py-3 text-center font-medium text-black transition-transform duration-300 hover:-translate-y-0.5"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
        </div>
      </SectionReveal>

      <footer className="py-10 text-sm text-white/40">
        Built with Next.js, Tailwind CSS, and Framer Motion.
      </footer>
    </main>
  );
}
