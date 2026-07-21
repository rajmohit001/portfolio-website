type IconProps = React.HTMLAttributes<SVGElement>

/** Monochrome silhouette wordmark-style logos (currentColor, no backgrounds) */
const SkillLogos = {
  Miro: (props: IconProps) => (
    <svg viewBox="0 0 80 28" fill="none" aria-hidden="true" {...props}>
      <text
        x="0"
        y="21"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "22px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        miro
      </text>
    </svg>
  ),
  Jira: (props: IconProps) => (
    <svg viewBox="0 0 72 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 4L4 14l8 10 8-10-8-10zm0 6.5L8.5 14 12 17.5 15.5 14 12 10.5z"
        fill="currentColor"
      />
      <text
        x="26"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Jira
      </text>
    </svg>
  ),
  Notion: (props: IconProps) => (
    <svg viewBox="0 0 96 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 5h10.5c1.2 0 2.2.3 2.9 1 .7.6 1.1 1.5 1.1 2.6v11.2c0 .4-.1.7-.4.9-.3.2-.6.3-1 .2l-11.8-2.1c-.5-.1-.8-.5-.8-1V6.2c0-.7.5-1.2 1.2-1.2H6zm2.2 2.3v10.3l8.8 1.5V9.2c0-.4-.3-.7-.7-.7H8.2z"
        fill="currentColor"
      />
      <text
        x="26"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Notion
      </text>
    </svg>
  ),
  Figma: (props: IconProps) => (
    <svg viewBox="0 0 88 28" fill="none" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="5" fill="currentColor" />
      <circle cx="8" cy="20" r="5" fill="currentColor" opacity="0.7" />
      <circle cx="18" cy="8" r="5" fill="currentColor" opacity="0.85" />
      <path
        d="M13 14a5 5 0 1 1 0 10h-5v-5a5 5 0 0 1 5-5z"
        fill="currentColor"
        opacity="0.55"
      />
      <text
        x="30"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Figma
      </text>
    </svg>
  ),
  Amplitude: (props: IconProps) => (
    <svg viewBox="0 0 120 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 22L10 6h3l6 16h-3.2l-1.2-3.4H8.4L7.2 22H4zm5.2-6h4.4l-2.2-6.2L9.2 16z"
        fill="currentColor"
      />
      <text
        x="26"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "15px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Amplitude
      </text>
    </svg>
  ),
  Asana: (props: IconProps) => (
    <svg viewBox="0 0 88 28" fill="none" aria-hidden="true" {...props}>
      <circle cx="8" cy="9" r="4.5" fill="currentColor" />
      <circle cx="20" cy="9" r="4.5" fill="currentColor" />
      <circle cx="14" cy="19" r="4.5" fill="currentColor" />
      <text
        x="30"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Asana
      </text>
    </svg>
  ),
  Linear: (props: IconProps) => (
    <svg viewBox="0 0 90 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 20.5L18.5 8A9 9 0 0 1 22 14.5 9 9 0 0 1 12.5 22 9 9 0 0 1 6 20.5z"
        fill="currentColor"
      />
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Linear
      </text>
    </svg>
  ),
  PowerBI: (props: IconProps) => (
    <svg viewBox="0 0 110 28" fill="none" aria-hidden="true" {...props}>
      <rect x="4" y="14" width="4" height="10" rx="1" fill="currentColor" />
      <rect x="10" y="10" width="4" height="14" rx="1" fill="currentColor" />
      <rect x="16" y="6" width="4" height="18" rx="1" fill="currentColor" />
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "15px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Power BI
      </text>
    </svg>
  ),
  Docker: (props: IconProps) => (
    <svg viewBox="0 0 100 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 16h3v3H4v-3zm4 0h3v3H8v-3zm4 0h3v3h-3v-3zm-8-4h3v3H4v-3zm4 0h3v3H8v-3zm4 0h3v3h-3v-3zm4 0h3v3h-3v-3zm-8-4h3v3H8V8zm4 0h3v3h-3V8zm12.5 12c-.3 1.4-1.4 2.2-3 2.2H3v-1.5h18.2c.7 0 1.1-.3 1.2-.8.5-2.2 1.4-3.4 3.6-4.6 1.5-.8 3.4-1.3 5.5-1.3.4 0 .8 0 1.2.1-.8 1.2-1.2 2.6-1.2 4.1 0 .6.1 1.2.2 1.8z"
        fill="currentColor"
      />
      <text
        x="36"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "15px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Docker
      </text>
    </svg>
  ),
  Linux: (props: IconProps) => (
    <svg viewBox="0 0 88 28" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="16" rx="7" ry="9" fill="currentColor" />
      <circle cx="9.5" cy="12" r="1.2" fill="white" className="dark:fill-gray-950" />
      <circle cx="14.5" cy="12" r="1.2" fill="white" className="dark:fill-gray-950" />
      <text
        x="26"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Linux
      </text>
    </svg>
  ),
  N8n: (props: IconProps) => (
    <svg viewBox="0 0 72 28" fill="none" aria-hidden="true" {...props}>
      <circle cx="7" cy="14" r="4" fill="currentColor" />
      <circle cx="18" cy="14" r="4" fill="currentColor" />
      <path d="M11 14h3" stroke="currentColor" strokeWidth="2" />
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        n8n
      </text>
    </svg>
  ),
  AWS: (props: IconProps) => (
    <svg viewBox="0 0 72 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 18c2 2.5 6 4 12 4s10-1.5 12-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <text
        x="4"
        y="14"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "14px",
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        aws
      </text>
    </svg>
  ),
  SQL: (props: IconProps) => (
    <svg viewBox="0 0 64 28" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="8" rx="9" ry="3.5" fill="currentColor" />
      <path
        d="M3 8v10c0 2 4 3.5 9 3.5s9-1.5 9-3.5V8"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "0.02em",
        }}
      >
        SQL
      </text>
    </svg>
  ),
  GA: (props: IconProps) => (
    <svg viewBox="0 0 120 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 22V8l6 14 6-14v14"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "13px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Google Analytics
      </text>
    </svg>
  ),
  Confluence: (props: IconProps) => (
    <svg viewBox="0 0 120 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 18c2-6 6-10 10-10 2 0 3 1 4 3 2 6 6 10 10 10 2 0 3-1 4-3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <text
        x="36"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "14px",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        Confluence
      </text>
    </svg>
  ),
  VPS: (props: IconProps) => (
    <svg viewBox="0 0 72 28" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="6" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M7 12h10M7 16h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "0.02em",
        }}
      >
        VPS
      </text>
    </svg>
  ),
  SSH: (props: IconProps) => (
    <svg viewBox="0 0 72 28" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <text
        x="6.5"
        y="18"
        fill="currentColor"
        style={{
          fontFamily: "ui-monospace, monospace",
          fontSize: "11px",
          fontWeight: 700,
        }}
      >
        &gt;_
      </text>
      <text
        x="28"
        y="20"
        fill="currentColor"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "0.02em",
        }}
      >
        SSH
      </text>
    </svg>
  ),
}

const skills = [
  { name: "Miro", Logo: SkillLogos.Miro },
  { name: "Jira", Logo: SkillLogos.Jira },
  { name: "Notion", Logo: SkillLogos.Notion },
  { name: "Figma", Logo: SkillLogos.Figma },
  { name: "Amplitude", Logo: SkillLogos.Amplitude },
  { name: "Asana", Logo: SkillLogos.Asana },
  { name: "Linear", Logo: SkillLogos.Linear },
  { name: "Power BI", Logo: SkillLogos.PowerBI },
  { name: "Google Analytics", Logo: SkillLogos.GA },
  { name: "Confluence", Logo: SkillLogos.Confluence },
  { name: "Docker", Logo: SkillLogos.Docker },
  { name: "Linux", Logo: SkillLogos.Linux },
  { name: "n8n", Logo: SkillLogos.N8n },
  { name: "AWS", Logo: SkillLogos.AWS },
  { name: "SQL", Logo: SkillLogos.SQL },
  { name: "VPS", Logo: SkillLogos.VPS },
  { name: "SSH", Logo: SkillLogos.SSH },
]

export default function LogoCloud() {
  return (
    <section
      id="skills"
      aria-label="Skills and tools"
      className="mt-24 flex animate-slide-up-fade flex-col items-center justify-center gap-y-8 text-center sm:mt-32"
      style={{ animationDuration: "1500ms" }}
    >
      <div>
        <p className="text-lg font-medium tracking-tighter text-gray-800 dark:text-gray-200">
          Skills & tools I work with
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-gray-600 dark:text-gray-400">
          Product, growth, analytics, and infrastructure — the stack behind
          measurable outcomes.
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {skills.map(({ name, Logo }) => (
          <div
            key={name}
            className="flex h-12 w-full max-w-[9rem] items-center justify-center text-gray-800 transition hover:text-indigo-600 dark:text-gray-200 dark:hover:text-indigo-400"
            title={name}
          >
            <Logo className="h-7 w-auto max-w-full" />
          </div>
        ))}
      </div>
    </section>
  )
}
