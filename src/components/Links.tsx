import Image from "next/image";
import {
  ArrowUpRightIcon,
  CodeIcon,
  GlobeIcon,
} from "@phosphor-icons/react/ssr";

const projects = [
  {
    name: "API Tools",
    category: "DEVELOPER PLATFORM",
    role: "Frontend engineering",
    screenshot: "/projects/api-tools.png",
    screenshotAlt:
      "API Tools homepage with DNS intelligence, UPI validation, and QR code APIs.",
    description:
      "Making infrastructure a little more approachable. A clear, developer-focused interface for DNS intelligence, UPI utilities, and API documentation.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    demo: "https://apitools.piyush.tech/",
    github: undefined,
  },
  {
    name: "Dev Events",
    category: "EVENT MANAGEMENT",
    role: "Full-stack development",
    screenshot: undefined,
    screenshotAlt: "",
    description:
      "Connecting developers through experiences. A full-stack platform for discovering events, managing registrations, and finding what’s happening next.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Cloudinary"],
    demo: "https://dev-events-swart.vercel.app/",
    github: "https://github.com/piyush-sagar/dev-events",
  },
  {
    name: "Automata Studio",
    category: "INTERACTIVE LEARNING",
    role: "Frontend engineering",
    screenshot: "/projects/automata-studio.jpg",
    screenshotAlt:
      "Automata Studio editor showing the Contains 101 DFA, machine properties, and an accepted simulation.",
    description:
      "Bringing computation theory to life. An interactive laboratory for building finite automata, pushdown automata, and Turing machines, with step-by-step simulation and algorithm exploration.",
    stack: ["Next.js", "React", "React Flow"],
    demo: "https://automata.piyush.tech/editor",
    github: undefined,
  },
];

export default function Links() {
  return (
    <section
      id="links"
      className="section container work-section"
      aria-labelledby="work-title"
    >
      <div className="section-label">
        <span>01 / SELECTED WORK</span>
        <span className="label-line" />
      </div>
      <div className="section-heading">
        <div>
          <h2 id="work-title">
            Ideas, brought to life<span className="accent-text">.</span>
          </h2>
          <p className="section-subtitle">
            A few things I’ve built while learning, experimenting, and solving
            problems.
          </p>
        </div>
        <a
          href="https://github.com/piyush-sagar"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          More on GitHub <ArrowUpRightIcon size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={project.name} className="project-card">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-visual-link"
              aria-label={`Visit ${project.name} live site (opens in a new tab)`}
            >
              <div className="project-visual project-screenshot">
                {project.screenshot ? (
                  <Image
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    fill
                    sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1240px) 50vw, 568px"
                    className="project-screenshot-image"
                  />
                ) : (
                  <div className="project-preview-pending">
                    <GlobeIcon size={32} aria-hidden="true" />
                    <strong>{project.name}</strong>
                    <span>Screenshot coming soon</span>
                  </div>
                )}
              </div>
              <span className="project-open">
                <ArrowUpRightIcon size={22} aria-hidden="true" />
              </span>
            </a>
            <div className="project-info">
              <div className="project-eyebrow">
                <span>{project.category}</span>
                <span>0{index + 1}</span>
              </div>
              <div className="project-title-row">
                <h3>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name}
                  </a>
                </h3>
                <span>{project.role}</span>
              </div>
              <p>{project.description}</p>
              <ul className="project-tags">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-actions">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GlobeIcon size={17} aria-hidden="true" />
                  Live site <ArrowUpRightIcon size={15} aria-hidden="true" />
                </a>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CodeIcon size={17} aria-hidden="true" />
                    Source code{" "}
                    <ArrowUpRightIcon size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
