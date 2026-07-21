import {
  RiCloudLine,
  RiDatabase2Line,
  RiFlowChart,
  RiHardDrive2Line,
  RiLayoutGridLine,
  RiLineChartLine,
  RiServerLine,
  RiShipLine,
  RiTerminalBoxLine,
  RiToolsLine,
} from "@remixicon/react"

const skills = [
  {
    name: "Linux & SSH",
    description: "Server management & secure access",
    icon: RiTerminalBoxLine,
  },
  {
    name: "Docker",
    description: "Containerization & deployment",
    icon: RiShipLine,
  },
  {
    name: "n8n Automation",
    description: "Workflow automation & integrations",
    icon: RiFlowChart,
  },
  {
    name: "Cloud",
    description: "Cloud infrastructure & services",
    icon: RiCloudLine,
  },
  {
    name: "System Architecture",
    description: "Designing scalable systems",
    icon: RiLayoutGridLine,
  },
  {
    name: "VPS",
    description: "Virtual private servers",
    icon: RiHardDrive2Line,
  },
  {
    name: "SaaS Tools",
    description: "Product & growth tool stack",
    icon: RiToolsLine,
  },
  {
    name: "Monitoring",
    description: "Observability & uptime tracking",
    icon: RiLineChartLine,
  },
  {
    name: "Server Management",
    description: "Provisioning & maintenance",
    icon: RiServerLine,
  },
  {
    name: "Databases",
    description: "Data modeling & operations",
    icon: RiDatabase2Line,
  },
]

export default function LogoCloud() {
  return (
    <section
      id="skills"
      aria-label="Skills and tools"
      className="mx-auto mt-24 max-w-6xl px-3 sm:mt-32"
    >
      <div className="animate-slide-up-fade text-center" style={{ animationDuration: "1500ms" }}>
        <p className="text-lg font-medium tracking-tighter text-gray-800 dark:text-gray-200">
          Skills & Tools I work with
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600 dark:text-gray-400">
          From product strategy to hands-on infrastructure — the stack that powers
          growth experiments and reliable systems.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:border-indigo-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-950 dark:hover:border-indigo-900"
          >
            <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition group-hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-400 dark:ring-indigo-900">
              <skill.icon className="size-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                {skill.name}
              </p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {skill.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
