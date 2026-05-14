import { Container, Section } from "@/components/craft";
import { JsonLd } from "@/components/seo/json-ld";
import { SendMessageSection } from "@/components/contact/send-message-section";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Waves,
} from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title:
    "Hydrogen Gas Solutions for Detection, Monitoring, Analysis, and Process Safety",
  description:
    "Explore hydrogen gas solutions for detection, monitoring, analysis, process safety, gas conditioning, storage, refueling, and integrated industrial hydrogen applications.",
  alternates: {
    canonical: "/hydrogen-solutions",
  },
};

const heroLinks = [
  {
    title: "Hydrogen Sensors",
    href: "/products/industrial-hydrogen-concentration-sensor-pdm300",
  },
  {
    title: "Hydrogen Gas Detectors",
    href: "/products/fixed-hydrogen-leak-monitoring-system-na1000ms",
  },
  {
    title: "Hydrogen Leak Detectors",
    href: "/products/portable-hydrogen-leak-detector-na-1",
  },
  {
    title: "Hydrogen Gas Analyzers",
    href: "/products/portable-hydrogen-analyzer-ra601h-ii",
  },
  {
    title: "Process Monitoring Solutions",
    href: "/products/online-hydrogen-leak-monitoring-system-na1000ja",
  },
  {
    title: "Hydrogen Refueling and Storage Solutions",
    href: "/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b",
  },
];

const functionGroups = [
  {
    title: "Hydrogen Sensors",
    text: "Hydrogen sensors are used as the sensing layer inside safety devices, control systems, and integrated monitoring equipment.",
    products: [
      "H2 sensor",
      "OEM sensor module",
      "compact sensor",
      "battery enclosure sensor",
    ],
  },
  {
    title: "Hydrogen Detection",
    text: "Hydrogen detection solutions are used to identify leaks and warn operators before gas accumulation becomes dangerous.",
    products: [
      "fixed detector",
      "portable detector",
      "leak detection system",
      "alarm controller",
    ],
  },
  {
    title: "Hydrogen Analysis",
    text: "Hydrogen analyzers are used when users need concentration, purity, humidity, or process-gas information beyond simple leak warning.",
    products: [
      "hydrogen analyzer",
      "inline analyzer",
      "purity analyzer",
      "process analyzer",
    ],
  },
  {
    title: "Process Monitoring and Conditioning",
    text: "Process solutions help users monitor hydrogen in operating streams and improve gas quality before use, storage, or downstream application.",
    products: [
      "sampling system",
      "conditioning panel",
      "dryer",
      "purifier",
      "process monitor",
    ],
  },
  {
    title: "Compression, Storage, and Refueling",
    text: "Hydrogen handling at system level often requires pressure management, storage, transfer, and refueling infrastructure.",
    products: [
      "hydrogen booster",
      "compressor",
      "refueling skid",
      "storage package",
      "integrated station system",
    ],
  },
];

const problemGroups = [
  {
    title: "Need to detect small hydrogen leaks",
    items: [
      "high-sensitivity hydrogen sensor",
      "leak detector",
      "portable inspection device",
    ],
  },
  {
    title: "Need continuous hydrogen monitoring in a fixed area",
    items: ["fixed detector", "area monitor", "controller and alarm system"],
  },
  {
    title: "Need hydrogen gas analysis in a process or test environment",
    items: ["hydrogen gas analyzer", "inline analyzer", "gas quality monitor"],
  },
  {
    title: "Need to improve hydrogen quality before use",
    items: [
      "hydrogen dryer",
      "purification system",
      "sampling and conditioning unit",
    ],
  },
  {
    title: "Need a complete hydrogen operating package",
    items: [
      "compression unit",
      "storage and transfer system",
      "refueling package",
      "integrated project solution",
    ],
  },
];

const applicationGroups = [
  {
    title: "Hydrogen Production",
    text: "Hydrogen production environments need leak detection, process monitoring, gas conditioning, and control support.",
    products: ["sensor", "inline analyzer", "dryer", "purification system"],
  },
  {
    title: "Electrolyzer Systems",
    text: "Electrolyzer installations require hydrogen monitoring, gas quality management, and safety controls around production and balance-of-plant areas.",
    products: [
      "fixed detector",
      "analyzer",
      "control interface",
      "sampling system",
    ],
  },
  {
    title: "Fuel Cell Systems",
    text: "Fuel cell applications require leak awareness, stable gas handling, and dependable detection near storage, supply, and operating points.",
    products: ["compact sensor", "leak detector", "integrated safety module"],
  },
  {
    title: "Battery Rooms and Enclosures",
    text: "Battery environments may require hydrogen monitoring where off-gassing or enclosure accumulation is a concern.",
    products: ["battery room monitor", "compact sensor", "fixed detector"],
  },
  {
    title: "Refineries and Process Plants",
    text: "Hydrogen in refining and process industries often requires continuous monitoring, analysis, and gas conditioning at multiple stages.",
    products: ["process analyzer", "hydrogen monitor", "sampling panel", "purifier"],
  },
  {
    title: "Hydrogen Storage and Refueling",
    text: "Storage, transfer, and refueling systems need leak detection, compression support, and integrated safety monitoring.",
    products: ["hydrogen leak detector", "compressor", "booster", "refueling skid"],
  },
];

const workflowSteps = [
  {
    title: "Sense",
    text: "The sensor layer finds early hydrogen signals and helps identify abnormal gas conditions.",
    icon: Waves,
  },
  {
    title: "Detect",
    text: "Fixed or portable devices confirm leaks, gas build-up, or alarm-level events.",
    icon: Search,
  },
  {
    title: "Analyze",
    text: "Analyzers confirm concentration, purity, humidity, and process condition.",
    icon: Gauge,
  },
  {
    title: "Condition",
    text: "Drying, purification, and sampling systems improve gas quality before use or transfer.",
    icon: Sparkles,
  },
  {
    title: "Handle and Use",
    text: "Compression, storage, transfer, refueling, and integrated system use complete the workflow.",
    icon: Target,
  },
];

const knowledgeBlocks = [
  {
    title: "What is hydrogen gas?",
    text: "Hydrogen gas is a light, colorless gas made of two hydrogen atoms, known as H2. It is widely used in industrial, energy, and process applications.",
  },
  {
    title: "Why is hydrogen difficult to detect?",
    text: "Hydrogen is colorless, odorless, and highly flammable. Because leaks are hard to notice without instruments, dedicated hydrogen detection equipment is needed.",
  },
  {
    title: "Why hydrogen solutions matter",
    text: "Hydrogen solutions support safety, operating efficiency, gas quality control, and process compliance across production, storage, transfer, and use.",
  },
];

const faqItems = [
  {
    question: "What hydrogen gas solutions are used in industrial environments?",
    answer:
      "Industrial hydrogen environments often use sensors, fixed detectors, portable leak detectors, analyzers, sampling units, control systems, and integrated handling packages.",
  },
  {
    question:
      "What is the difference between a hydrogen sensor and a hydrogen gas detector?",
    answer:
      "A sensor is the sensing element or module, while a detector is the finished device that uses sensing technology to give readings, alarms, or outputs.",
  },
  {
    question: "When do I need a hydrogen gas analyzer?",
    answer:
      "You need an analyzer when hydrogen concentration, purity, humidity, oxygen content, or process gas condition must be measured more precisely than a simple leak alarm.",
  },
  {
    question: "What is included in a hydrogen process monitoring solution?",
    answer:
      "It may include sensors, detectors, analyzers, control interfaces, sampling systems, drying units, and condition-monitoring components.",
  },
  {
    question:
      "How do hydrogen purification and drying systems fit into the workflow?",
    answer:
      "They improve gas condition before storage, downstream use, or process analysis, helping control moisture, contaminants, and gas quality stability.",
  },
  {
    question:
      "What applications need hydrogen leak detection and monitoring?",
    answer:
      "Fuel cell systems, electrolyzers, battery rooms, storage areas, refineries, gas cabinets, industrial lines, and refueling stations all commonly need hydrogen monitoring.",
  },
  {
    question:
      "Can hydrogen solutions be customized for different industries?",
    answer:
      "Yes. Hydrogen systems are often adapted to different operating pressures, gas conditions, environments, monitoring points, and industry safety requirements.",
  },
];

const authoritySources = [
  {
    title: "DOE: Hydrogen Fuel Basics",
    href: "https://www.energy.gov/cmei/fuels/hydrogen-fuel-basics",
  },
  {
    title: "DOE: Safety, Codes and Standards Basics",
    href: "https://www.energy.gov/cmei/fuels/safety-codes-and-standards-basics",
  },
  {
    title: "NFPA 2: Hydrogen Technologies Code",
    href: "https://www.nfpa.org/codes-and-standards/nfpa-2-standard-development/2",
  },
];

export default function HydrogenSolutionsPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Hydrogen Solutions", path: "/hydrogen-solutions" },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);
  const faqSchema = buildFaqSchema(faqItems);
  const pageSchema = buildWebPageSchema({
    title:
      "Hydrogen Gas Solutions for Detection, Monitoring, Analysis, and Process Safety",
    description:
      "Explore hydrogen gas solutions for detection, monitoring, analysis, gas conditioning, storage, refueling, and integrated industrial hydrogen applications.",
    path: "/hydrogen-solutions",
    breadcrumbItems,
    about: [
      { "@type": "Thing", name: "Hydrogen gas solutions" },
      { "@type": "Thing", name: "Hydrogen monitoring" },
      { "@type": "Thing", name: "Hydrogen process safety" },
    ],
  });

  return (
    <main>
      <JsonLd data={[pageSchema, breadcrumbSchema, faqSchema]} />
      <Section className="overflow-hidden pt-10 md:pt-14">
        <Container>
          <div className="space-y-8">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">
                Hydrogen Solutions Hub
              </span>
              <h1 className="max-w-5xl text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                Hydrogen Gas Solutions for Detection, Monitoring, Analysis, and
                Process Safety
              </h1>
              <p className="max-w-4xl text-lg leading-8 text-slate-600">
                Support safer hydrogen production, storage, transport, and
                industrial use with solutions ranging from sensors and leak
                detectors to analyzers, process systems, and integrated hydrogen
                applications.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-blue-800 bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
              >
                Explore Hydrogen Products
              </Link>
              <Link
                href="/hydrogen-gas"
                className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-6 py-3 text-sm font-semibold text-blue-900 transition hover:border-blue-400 hover:bg-blue-100"
              >
                Learn About Hydrogen Gas
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {heroLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="rounded-[1.5rem] border border-white/70 bg-white/85 p-5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <p className="text-base font-semibold text-slate-950 transition hover:text-blue-900">
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Quick Overview
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              Hydrogen gas solutions include the devices and systems used to
              detect, monitor, analyze, condition, and manage hydrogen safely
              across industrial and energy applications. Depending on the
              operating environment, these solutions may include sensors, fixed
              detectors, portable leak detectors, gas analyzers, process
              monitoring systems, purification units, compressors, and
              integrated refueling or storage packages.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-700">
              If you want the basic background first, visit our{" "}
              <Link
                href="/hydrogen-gas"
                className="font-semibold text-blue-900 transition hover:text-blue-700"
              >
                hydrogen gas guide
              </Link>{" "}
              for definitions, uses, hazards, and detection basics.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Solutions by Function
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {functionGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {group.text}
                  </p>
                  <Link
                    href="/hydrogen-gas"
                    className="mt-4 inline-flex items-center text-sm font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    Learn why hydrogen monitoring matters
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.products.map((product) => (
                      <span
                        key={product}
                        className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Solutions by Problem
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {problemGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {group.title}
                  </h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Solutions by Application
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {applicationGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {group.text}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.products.map((product) => (
                      <span
                        key={product}
                        className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Integrated Hydrogen Workflow
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              {workflowSteps.map(({ title, text, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sky-700 shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Light Knowledge
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {knowledgeBlocks.map((block) => (
                <div
                  key={block.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {block.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Standards and Engineering References
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              Hydrogen solution design usually connects product selection with
              public safety guidance, code expectations, and process knowledge.
              These references help frame where detection, analysis, and
              handling equipment fit in broader industrial hydrogen systems.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {authoritySources.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-5 text-sm font-medium leading-7 text-slate-800 transition hover:border-sky-300 hover:bg-sky-50"
                >
                  {source.title}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-4xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <div
                  key={item.question}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-slate-950">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <SendMessageSection
        leftTitle="Tell Us Your Hydrogen Application"
        leftText="Request a hydrogen solution recommendation and talk to us about detection, monitoring, analysis, and process safety for your project."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
