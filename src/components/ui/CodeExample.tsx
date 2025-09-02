import Code from "@/components/Code"
import {
  RiLinksLine,
  RiPlugLine,
  RiShieldKeyholeLine,
  RiStackLine,
} from "@remixicon/react"
import { Badge } from "../Badge"
import CodeExampleTabs from "./CodeExampleTabs"

const code = `CREATE TABLE Work_Experience (
    company_name VARCHAR(255),
    role VARCHAR(255),
    location VARCHAR(255),
    start_date DATE,
    end_date DATE,
    achievements TEXT[]
);

INSERT INTO Work_Experience VALUES
(
    'Edge-Forex',
    'Associate Product Manager',
    'Toronto (Remote)',
    '2024-07-01',
    'Present',
    ARRAY[
        'Architected LLM-Oracle integration analyzing trading patterns, improving trader LTV by 27% through predictive alerts',
        'Drove YouTube growth via PLG principles: Executed 15+ A/B tests (thumbnails/CTAs), achieving 22% higher CTR and 15% subscriber growth',
        'Optimized viewer retention 18% through video-editor collaboration and content pipeline restructuring',
        'Reduced onboarding drop-offs 15% via data validation frameworks',
        'Built real-time KPI dashboards accelerating growth decisions 40%'
    ]
);

INSERT INTO Work_Experience VALUES
(
    'Edge-Forex',
    'Product Testing Intern',
    'Toronto (Remote)',
    '2024-06-01',
    '2024-07-01',
    ARRAY[
        'Audited 5+ product tests using SQL validation, resolving 98% data inconsistencies',
        'Streamlined deployment documentation, reducing errors 25%'
    ]
);

INSERT INTO Work_Experience VALUES
(
    'ColleGM / StockTutor',
    'Product Management Intern',
    'Gurugram, Haryana',
    '2024-01-01',
    '2024-05-01',
    ARRAY[
        'Managed timelines for 5+ training programs using Asana and JIRA, achieving 100% on-time delivery despite shifting priorities',
        'Automated compliance dashboards to monitor sprint metrics, improving efficiency by 15%',
        'Analyzed transactional datasets using Power BI and Excel, reducing reporting errors by 20% and aligning deliverables with regulatory requirements',
        'Partnered with QA and engineering teams across geographies to resolve data discrepancies and support regulatory documentation'
    ]
);`

const code2 = `CREATE TABLE Certifications (
    name VARCHAR(255),
    org VARCHAR(255),
    credential_id VARCHAR(255),
    credential_url TEXT,
    courses TEXT[],
    skills TEXT[]
);

INSERT INTO Certifications VALUES
(
    'IBM Product Manager Professional Certificate',
    'IBM (via Coursera)',
    'KFCZCD84LV0S',
    'https://www.coursera.org/account/accomplishments/specialization/certificate/KFCZCD84LV0S',
    ARRAY[
        'Introduction to Product Management',
        'Software Product Management Fundamentals',
        'Agile Fundamentals for Product Management',
        'Hypothesis-Driven Development',
        'Go to Market & Product Marketing Fundamentals',
        'Product Management Capstone',
        'Defining and Delivering Value in Product Management'
    ],
    ARRAY[
        'Product Management',
        'Agile',
        'Roadmapping',
        'Market Research',
        'Go-To-Market Strategy',
        'Product Marketing',
        'User-Centered Design',
        'Data-Driven Decision Making'
    ]
);`

const features = [
  {
    name: "Growth & Product",
    description:
      "A/B Testing • Funnel Optimization • Cohort Analysis • Product-Led Growth • KPI Tracking • Go-to-Market Strategy • Roadmapping",
    icon: RiStackLine,
  },
  {
    name: "Technical & Tools",
    description:
      "SQL • Power BI • Wireframing & Prototyping • Java • JIRA • Confluence • Google Analytics.",
    icon: RiPlugLine,
  },
  {
    name: "AI & Analytics",
    description:
      "Predictive Analytics • Behavioral Segmentation • Data Dashboards • Machine Learning Basics",
    icon: RiLinksLine,
  },
  {
    name: "Design & Process",
    description:
      "UX/UI Design • Landing Page Optimization • Adobe Creative Suite • Scrum • Agile Execution • Hypothesis-Driven Development",
    icon: RiShieldKeyholeLine,
  },
]

export default function CodeExample() {
  return (
    <section
      aria-labelledby="code-example-title"
      className="mx-auto mt-28 w-full max-w-6xl px-3"
    >
      <Badge>Built by curiosity, driven by code.</Badge>
      <h2
        id="code-example-title"
        className="mt-2 inline-block bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-gray-50 dark:to-gray-300"
      >
        My Journey in <br /> Tech &  Product
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
        From building skills to applying them in real-world impact.
      </p>
      <CodeExampleTabs
        tab1={
          <Code code={code} lang="sql" copy={false} className="h-[40rem]" />
        }
        tab2={
          <Code
            code={code2}
            lang="javascript"
            copy={false}
            className="h-[40rem]"
          />
        }
      />
      <dl className="mt-24 grid grid-cols-4 gap-10">
        {features.map((item) => (
          <div
            key={item.name}
            className="col-span-full sm:col-span-2 lg:col-span-1"
          >
            <div className="w-fit rounded-lg p-2 shadow-md shadow-indigo-400/30 ring-1 ring-black/5 dark:shadow-indigo-600/30 dark:ring-white/5">
              <item.icon
                aria-hidden="true"
                className="size-6 text-indigo-600 dark:text-indigo-400"
              />
            </div>
            <dt className="mt-6 font-semibold text-gray-900 dark:text-gray-50">
              {item.name}
            </dt>
            <dd className="mt-2 leading-7 text-gray-600 dark:text-gray-400">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
