import React, { useEffect, useMemo, useState } from "react";
import { portfolioData as data } from "../data/portfolioData";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ChevronDown,
  MapPin,
  Sun,
  Moon,
  ArrowRight,
  Layers,
  FolderKanban,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Clock,
} from "lucide-react";
import type { Project } from "../data/portfolioData";
import { motion } from "framer-motion";

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => "dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const system = window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const initial = stored ?? system;
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  useEffect(() => {
    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mql) return;
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("theme")) {
        const next = e.matches ? "dark" : "light";
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
      }
    };
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
  }, []);

  const toggle = () => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("theme", next);
      return next;
    });
  };

  return { theme, toggle };
}

function ThemeToggleButton({
  theme,
  onToggle,
}: {
  theme: "light" | "dark";
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="inline-flex items-center justify-center size-9 rounded-lg border border-line bg-raised text-ink hover:border-mint/40 dark:text-paper transition"
      aria-label="Toggle theme"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

const SECTION_IDS = [
  "experience",
  "work",
  "craft",
  "education",
  "contact",
] as const;

const MOBILE_NAV = [
  { id: "experience", label: "Exp", Icon: Briefcase },
  { id: "work", label: "Work", Icon: FolderKanban },
  { id: "craft", label: "Design", Icon: Layers },
  { id: "education", label: "Edu", Icon: GraduationCap },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;

function useScrollSpy(ids: readonly string[], rootMargin = "-50% 0px -45% 0px") {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && setActiveId(entry.target.id)
        ),
      { rootMargin }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids, rootMargin]);
  return activeId;
}

const smoothScrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const label = (id: string) =>
  ({
    experience: "Experience",
    work: "Work",
    craft: "Design",
    education: "Education",
    contact: "Contact",
  })[id] ?? id;

function ResumeButton({ className }: { className: string }) {
  return (
    <a
      href="/Mohamed_Ali_Trabelsi_CV_AI_Backend.pdf?v=nov28"
      download="Mohamed_Ali_Trabelsi_CV_AI_Backend.pdf"
      className={className}
    >
      <Download size={18} /> Resume
    </a>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 text-xs rounded-full border border-line bg-raised text-ink dark:text-paper">
      {children}
    </span>
  );
}

function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-line bg-white dark:bg-card">
      <div
        aria-hidden
        className="absolute -inset-1 rounded-3xl bg-[radial-gradient(70%_60%_at_100%_0%,rgba(110,231,183,0.12),transparent)] opacity-0 dark:opacity-100"
      />
      {project.image && !compact && (
        <div className="relative h-52 overflow-hidden border-b border-line bg-[#0f141b] sm:h-60">
          <img
            src={project.image}
            alt=""
            className={
              project.imageFit === "contain"
                ? "h-full w-full object-contain object-center"
                : "h-full w-full object-cover object-center"
            }
          />
        </div>
      )}
      <div className="relative p-5 sm:p-6">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <p className="mt-1 text-sm text-mist">{project.summary}</p>
        {(project.url || project.demoUrl || project.demoComingSoon) && (
          <div className="mt-2 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-mint-dim hover:underline dark:text-mint"
              >
                {project.demoUrl.includes("lnkd.in") ||
                project.demoUrl.includes("linkedin.com") ? (
                  <Linkedin size={14} />
                ) : (
                  <ExternalLink size={14} />
                )}
                {project.demoLabel ?? "Live demo"}
              </a>
            )}
            {project.demoComingSoon && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-mist">
                <Clock size={14} /> Demo coming soon
              </span>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-mint-dim hover:underline dark:text-mint"
              >
                <Github size={14} /> GitHub
              </a>
            )}
          </div>
        )}
        {!compact && (
          <>
            <p className="mt-3 text-sm text-ink/80 dark:text-paper/80">
              {project.description}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-ink/80 dark:text-paper/80">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <ArrowRight
                    size={14}
                    className="mt-1 shrink-0 text-mint-dim dark:text-mint"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Pill key={tech}>{tech}</Pill>
          ))}
        </div>
      </div>
    </article>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return reduced;
}

function useActiveStep(length: number) {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduced || length < 2) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [reduced, length]);
  return reduced ? -1 : active;
}

function FlowStep({
  kicker,
  title,
  active,
  wide = false,
}: {
  kicker: string;
  title: string;
  active: boolean;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative min-w-0 rounded-xl border px-3 py-3 text-center transition-colors duration-500 ${
        wide ? "col-span-2 md:col-span-1" : ""
      } ${
        active
          ? "border-mint/70 bg-mint/15 shadow-[0_0_22px_rgba(110,231,183,0.16)]"
          : "border-line bg-raised"
      }`}
    >
      {active && (
        <motion.span
          aria-hidden
          className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint"
          animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <div className="text-[10px] uppercase tracking-[0.16em] text-mist">
        {kicker}
      </div>
      <div className="mt-1 text-sm font-semibold text-ink dark:text-paper">
        {title}
      </div>
    </div>
  );
}

function FlowLane({
  kicker,
  summary,
  steps,
}: {
  kicker: string;
  summary: string;
  steps: { kicker: string; title: string }[];
}) {
  const active = useActiveStep(steps.length);
  const wideLast = steps.length % 2 === 1;
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-mint-dim dark:text-mint font-semibold">
        {kicker}
      </p>
      <p className="mt-1 text-sm text-mist">{summary}</p>
      <div
        className={`mt-4 grid grid-cols-2 gap-3 ${
          steps.length > 4 ? "md:grid-cols-5" : "md:grid-cols-4"
        }`}
      >
        {steps.map((step, index) => (
          <FlowStep
            key={step.title}
            kicker={step.kicker}
            title={step.title}
            active={index === active}
            wide={wideLast && index === steps.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

function Architecture() {
  return (
    <div className="space-y-8">
      <FlowLane
        kicker="Services"
        summary="REST stays layered. PostgreSQL and MongoDB sit behind the service, and queues carry work that should not block the response."
        steps={[
          { kicker: "Clients", title: "Web / mobile" },
          { kicker: "API", title: "NestJS" },
          { kicker: "Core", title: "Domain services" },
          { kicker: "Data", title: "SQL / document" },
        ]}
      />
      <FlowLane
        kicker="Realtime"
        summary="Voice and live tracking stay on the socket. Tools are validated before they run, and a draft stops for the person's decision."
        steps={[
          { kicker: "Stream", title: "WebSocket" },
          { kicker: "Check", title: "Validated tools" },
          { kicker: "Hold", title: "Uncertain cases" },
          { kicker: "Decide", title: "Person reviews" },
        ]}
      />
      <FlowLane
        kicker="Delivery"
        summary="PR checks, then promote. Recette before prod. The voice agent can be tested offline, with no API key."
        steps={[
          { kicker: "PR", title: "lint / tests" },
          { kicker: "CI", title: "E2E / build" },
          { kicker: "Image", title: "Docker" },
          { kicker: "Recette", title: "gated promote" },
          { kicker: "Prod", title: "API / mobile" },
        ]}
      />
    </div>
  );
}

export default function PortfolioDevX() {
  const { theme, toggle } = useTheme();
  const activeId = useScrollSpy(SECTION_IDS);
  const fade = useMemo(
    () => ({
      hidden: { opacity: 0, y: 16 },
      show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
    }),
    []
  );

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-ink dark:text-paper">
      <div
        aria-hidden
        className="fixed inset-0 -z-10 opacity-0 dark:opacity-100 transition-opacity bg-glow"
      />

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-paper/80 pt-[env(safe-area-inset-top)] backdrop-blur dark:bg-ink/70">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 md:h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex min-w-0 items-center gap-2.5"
            aria-label="Go to top"
          >
            <img
              src="/anime-avatar.png"
              alt=""
              className="size-8 shrink-0 rounded-full object-cover ring-2 ring-line md:size-9"
            />
            <span className="truncate font-semibold tracking-tight">
              {data.name}
            </span>
          </button>

          <div className="shrink-0 md:hidden">
            <ThemeToggleButton theme={theme} onToggle={toggle} />
          </div>

          <div className="hidden items-center gap-1 md:flex">
            {SECTION_IDS.map((id) => (
              <button
                key={id}
                onClick={() => smoothScrollTo(id)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  activeId === id
                    ? "text-mint-dim dark:text-mint"
                    : "text-mist hover:text-ink dark:hover:text-paper"
                }`}
                aria-current={activeId === id ? "true" : undefined}
              >
                {label(id)}
              </button>
            ))}
            <ThemeToggleButton theme={theme} onToggle={toggle} />
          </div>
        </div>
      </nav>

      <header className="pt-20 md:pt-28">
        <div className="mx-auto max-w-6xl px-4">
          <motion.section
            variants={fade}
            initial="hidden"
            animate="show"
            className="relative grid gap-5 rounded-3xl border border-line bg-white p-4 shadow-2xl dark:bg-card sm:p-6 md:grid-cols-[1.2fr,1fr] md:gap-6 md:p-10"
          >
            <div className="absolute left-0 top-6 bottom-6 w-1 rounded-full bg-mint hidden md:block" />
            <div className="order-2 flex min-w-0 flex-col justify-center md:order-1 md:pl-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-mint-dim dark:text-mint font-semibold">
                {data.name}
              </p>
              <h1 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
                {data.headline}
              </h1>
              <p className="mt-3 text-mist max-w-prose">{data.tagline}</p>
              <p className="mt-2 text-sm text-mist inline-flex items-center gap-1">
                <MapPin size={14} /> {data.location} · {data.availability}
              </p>
              <p className="mt-4 max-w-2xl text-ink/80 dark:text-paper/80">
                {data.profile}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.languages.map((lang) => (
                  <Pill key={lang.label}>
                    {lang.label} · {lang.level}
                  </Pill>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Backend services", "Real-time AI", "WebSockets", "Python"].map(
                  (chip) => (
                    <Pill key={chip}>{chip}</Pill>
                  )
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-mint px-3 py-2 text-sm font-semibold text-ink hover:opacity-90 sm:px-4"
                >
                  <Mail size={18} /> Email me
                </a>
                <ResumeButton className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink px-3 py-2 text-sm font-semibold text-paper hover:opacity-90 dark:bg-paper dark:text-ink sm:w-auto sm:px-4" />
                <button
                  onClick={() => smoothScrollTo("work")}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-raised px-3 py-2 text-sm hover:border-mint/40 sm:px-4"
                >
                  <ChevronDown size={18} /> View work
                </button>
                <a
                  href={data.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-raised px-3 py-2 text-sm hover:border-mint/40 sm:px-4"
                >
                  <Github size={18} /> GitHub
                </a>
              </div>
            </div>

            <div className="relative order-1 grid place-items-center md:order-2">
              <div className="size-40 overflow-hidden rounded-full border border-line bg-[#f4ead4] shadow-xl sm:size-56 md:size-80">
                <img
                  src="/anime-avatar.png"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.section>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {data.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-line bg-white px-4 py-3 dark:bg-card"
              >
                <div className="text-lg font-bold text-mint-dim dark:text-mint">
                  {metric.value}
                </div>
                <div className="text-sm text-mist">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 pb-28 md:py-12 md:pb-12">
        <motion.section
          id="experience"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="scroll-mt-20 rounded-3xl border border-line bg-white p-5 md:p-8 dark:bg-card"
        >
          <h2 className="mb-4 text-xl font-bold md:text-2xl">Experience</h2>
          <div className="grid gap-6">
            {data.experience.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="rounded-2xl border border-line bg-raised p-4 sm:p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <h3 className="min-w-0 font-semibold">
                    {exp.role}{" "}
                    <span className="text-mist">@ {exp.company}</span>
                  </h3>
                  <span className="shrink-0 text-xs text-mist">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-mist">{exp.location}</p>
                <ul className="list-disc pl-5 mt-3 text-sm text-ink/80 dark:text-paper/80 space-y-1">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="work"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="scroll-mt-20"
        >
          <h2 className="mb-2 text-xl font-bold md:text-2xl">Selected Work</h2>
          <p className="mb-6 text-sm text-mist">
            Public repos and a live demo first. Click through, don&apos;t take
            my word for it.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {data.projects
              .filter((project) => project.featured)
              .map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
          </div>
          {data.projects.some((project) => !project.featured) && (
            <>
              <h3 className="mb-4 mt-10 text-lg font-semibold">Also built</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {data.projects
                  .filter((project) => !project.featured)
                  .map((project) => (
                    <ProjectCard
                      key={project.name}
                      project={project}
                      compact
                    />
                  ))}
              </div>
            </>
          )}
        </motion.section>

        <motion.section
          id="craft"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="scroll-mt-20 space-y-6"
        >
          <div className="rounded-3xl border border-line bg-white p-6 md:p-8 dark:bg-card">
            <h2 className="text-xl md:text-2xl font-bold">
              How I design software
            </h2>
            <p className="mb-6 mt-2 max-w-2xl text-sm text-mist">
              Backend services first, then the real-time path. Models and map
              providers stay behind a checked boundary.
            </p>
            <Architecture />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-line bg-white p-6 dark:bg-card">
              <h3 className="font-semibold text-lg">Realtime</h3>
              <p className="mt-2 text-sm text-mist">
                Live systems stay on the socket, with a boundary around tools
                and providers.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80 dark:text-paper/80">
                <li>WebSocket audio and live positions, not a batch later</li>
                <li>Appointment tools validated before they run</li>
                <li>Routing falls back when the provider fails</li>
                <li>Offline end-to-end tests when there is no API key</li>
                <li>A résumé draft is checked, then the person decides</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6 dark:bg-card">
              <h3 className="font-semibold text-lg">Platform</h3>
              <p className="mt-2 text-sm text-mist">
                The backend should stay readable after the product ships.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80 dark:text-paper/80">
                <li>Controller → application → domain → persistence</li>
                <li>PostgreSQL and MongoDB stay behind the service</li>
                <li>Queues for jobs that should not block the response</li>
                <li>Jest on the change, GitHub Actions on the pull request</li>
                <li>Image, recette, then prod. Not laptop-to-prod.</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {data.skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-line bg-white p-6 dark:bg-card"
              >
                <h3 className="font-semibold text-lg mb-3">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Pill key={skill}>{skill}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="education"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="scroll-mt-20 rounded-3xl border border-line bg-white p-5 md:p-8 dark:bg-card"
        >
          <h2 className="mb-4 text-xl font-bold md:text-2xl">Education</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {data.education.map((ed) => (
              <div
                key={ed.school}
                className="rounded-2xl border border-line bg-raised p-5"
              >
                <h3 className="font-semibold">{ed.school}</h3>
                <p className="text-sm text-ink/80 dark:text-paper/80">
                  {ed.degree}
                </p>
                <p className="text-xs text-mist">
                  {ed.period} · {ed.location}
                </p>
              </div>
            ))}
          </div>
          <h3 className="mb-3 mt-6 text-sm font-semibold">Activities</h3>
          <div className="flex flex-wrap gap-2">
            {data.community.map((item) => (
              <Pill key={item}>{item}</Pill>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="scroll-mt-20 rounded-3xl border border-line bg-white p-5 md:p-8 dark:bg-card"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <h2 className="text-xl font-bold md:text-2xl">Get in touch</h2>
              <p className="mt-1 text-mist">{data.lookingFor}</p>
              <p className="mt-1 text-sm text-mist">
                {data.location} · {data.availability}
              </p>
              <div className="mt-3 text-sm">
                <a
                  className="break-all underline decoration-mint hover:text-mint-dim dark:hover:text-mint"
                  href={`mailto:${data.email}`}
                >
                  {data.email}
                </a>
                <div className="text-mist mt-1">
                  {data.phone} · {data.location}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={data.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-raised px-4 py-2 text-sm hover:border-mint/40"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href={data.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-raised px-4 py-2 text-sm hover:border-mint/40"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
              <ResumeButton
                className="inline-flex items-center gap-2 rounded-xl bg-ink text-paper px-4 py-2 text-sm font-semibold hover:opacity-90 dark:bg-paper dark:text-ink"
              />
              <a
                href={`mailto:${data.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-mint px-4 py-2 text-sm font-semibold text-ink hover:opacity-90"
              >
                <Mail size={18} /> Email me
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-line px-4 py-8 pb-28 text-xs text-mist md:pb-8">
        © {new Date().getFullYear()} {data.name}. {data.lookingFor}{" "}
        {data.availability}.
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:bg-ink/90 md:hidden">
        <div className="grid grid-cols-5 px-1 pt-1">
          {MOBILE_NAV.map(({ id, label: navLabel, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => smoothScrollTo(id)}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] ${
                activeId === id
                  ? "text-mint-dim dark:text-mint"
                  : "text-mist"
              }`}
              aria-current={activeId === id ? "true" : undefined}
            >
              <Icon size={16} />
              {navLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
