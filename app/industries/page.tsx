import { Container, Section } from "@/components/craft";
import { JsonLd } from "@/components/seo/json-ld";
import { SendMessageSection } from "@/components/contact/send-message-section";
import type { Metadata } from "next";
import Link from "next/link";
import { Gauge, Search, ShieldCheck, Waves } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Hydrogen Solutions by Industry",
  description:
    "Explore hydrogen solutions by industry, including electrolyzers, fuel cells, battery rooms, refineries, manufacturing, storage, transport, and refueling applications.",
  alternates: {
    canonical: "/industries",
  },
};

const overviewSteps = [
  {
    title: "Sense",
    text: "Find hydrogen at the sensing layer inside equipment and operating systems.",
    icon: Waves,
  },
  {
    title: "Detect",
    text: "Identify leaks and trigger warnings before gas build-up becomes dangerous.",
    icon: Search,
  },
  {
    title: "Analyze",
    text: "Measure concentration, purity, dew point, and process gas condition.",
    icon: Gauge,
  },
  {
    title: "Handle",
    text: "Support drying, conditioning, transfer, storage, refueling, and system use.",
    icon: ShieldCheck,
  },
];

const industries = [
  {
    title: "Hydrogen Production / Electrolyzers",
    oneLine:
      "Hydrogen is generated, separated, monitored, and transferred during operation.",
    stages:
      "Hydrogen appears in generation, gas separation, output control, and balance-of-plant areas.",
    needs:
      "Key needs: leak detection, area monitoring, gas analysis, drying, and process control.",
    related: "Related solutions: hydrogen sensors, fixed detectors, analyzers, dryers.",
  },
  {
    title: "Fuel Cell Systems",
    oneLine:
      "Hydrogen moves through supply lines, storage modules, and operating equipment.",
    stages:
      "Hydrogen appears near storage, supply points, compact enclosures, and active operating zones.",
    needs:
      "Key needs: compact-space leak detection, fast response, and stable sensing.",
    related:
      "Related solutions: compact sensors, portable leak detectors, fixed safety monitors.",
  },
  {
    title: "Battery Rooms and Energy Storage",
    oneLine:
      "Hydrogen may appear where off-gassing or enclosure accumulation becomes a concern.",
    stages:
      "Hydrogen risk is linked to enclosed areas, ventilation conditions, and battery operating environments.",
    needs:
      "Key needs: accumulation monitoring, ventilation-linked alarms, and room safety response.",
    related:
      "Related solutions: fixed detectors, room monitoring systems, compact hydrogen sensors.",
  },
  {
    title: "Refineries and Chemical Processing",
    oneLine:
      "Hydrogen is used in process streams, plant areas, and controlled operating points.",
    stages:
      "Hydrogen appears in reaction systems, gas lines, plant zones, and process control locations.",
    needs:
      "Key needs: process monitoring, leak detection, and gas quality analysis.",
    related:
      "Related solutions: process analyzers, fixed detectors, sampling and conditioning systems.",
  },
  {
    title: "Industrial Manufacturing",
    oneLine:
      "Hydrogen supports industrial processing, protective gas applications, and specialized operating systems.",
    stages:
      "Hydrogen may appear in treatment lines, equipment rooms, furnaces, production systems, and gas handling points.",
    needs:
      "Key needs: area safety, continuous monitoring, gas quality control, and maintenance inspection.",
    related:
      "Related solutions: sensors, detectors, process analyzers, and monitoring packages.",
  },
  {
    title: "Hydrogen Storage, Transport, and Refueling",
    oneLine:
      "Hydrogen moves through cylinders, tanks, transfer points, and refueling systems.",
    stages:
      "Hydrogen appears at storage interfaces, transfer points, pressure systems, and refueling packages.",
    needs:
      "Key needs: leakage control, pressure safety, transfer monitoring, and integrated protection.",
    related:
      "Related solutions: leak detectors, compressors / boosters, area monitoring, refueling package solutions.",
  },
];

const stageBlocks = [
  {
    title: "Production Stage",
    text: "Focus: generation, separation, and primary safety monitoring.",
    needs: "Needs: sensor, fixed detector, analyzer.",
  },
  {
    title: "Transfer and Storage Stage",
    text: "Focus: leak points, pressure systems, and area safety.",
    needs: "Needs: leak detector, fixed monitor, compressor/booster, alarm system.",
  },
  {
    title: "Process and Quality Stage",
    text: "Focus: purity, concentration, moisture, and conditioning.",
    needs: "Needs: analyzer, sampling system, purifier, dryer.",
  },
  {
    title: "End-Use / Operating Stage",
    text: "Focus: equipment safety, continuous monitoring, and maintenance inspection.",
    needs: "Needs: portable detector, fixed detector, sensor, integrated solution.",
  },
];

const detailSections = [
  {
    title: "Hydrogen Production and Electrolyzers",
    where:
      "Where hydrogen is used: generation, separation, process control, and gas output.",
    challenges:
      "Key challenges: leak detection, continuous monitoring, and purity management.",
    solutions: [
      "hydrogen sensors",
      "fixed hydrogen detectors",
      "hydrogen analyzers",
      "gas drying / conditioning systems",
    ],
  },
  {
    title: "Fuel Cell Systems",
    where:
      "Where hydrogen is used: supply lines, storage modules, and operating equipment.",
    challenges:
      "Key challenges: compact-space leak detection, fast response, and stable sensing.",
    solutions: [
      "compact sensors",
      "portable leak detectors",
      "fixed safety monitors",
    ],
  },
  {
    title: "Battery Rooms and Energy Storage",
    where:
      "Where hydrogen is used: off-gassing or enclosed-space accumulation scenarios.",
    challenges:
      "Key challenges: accumulation risk, ventilation-linked monitoring, and alarm response.",
    solutions: [
      "fixed detectors",
      "room monitoring systems",
      "compact hydrogen sensors",
    ],
  },
  {
    title: "Refineries and Chemical Processing",
    where:
      "Where hydrogen is used: process streams, plant areas, and control points.",
    challenges:
      "Key challenges: process monitoring, leak detection, and gas quality analysis.",
    solutions: [
      "process analyzers",
      "fixed detectors",
      "sampling and conditioning systems",
    ],
  },
  {
    title: "Storage, Transport, and Refueling",
    where:
      "Where hydrogen is used: cylinders, tanks, transfer points, and refueling systems.",
    challenges:
      "Key challenges: leakage, pressure control, and integrated safety.",
    solutions: [
      "leak detectors",
      "compressors / boosters",
      "area monitoring",
      "refueling package solutions",
    ],
  },
];

const capabilityColumns = [
  {
    title: "Sensors",
    items: ["hydrogen sensors", "compact sensors", "OEM sensor modules"],
  },
  {
    title: "Detection",
    items: ["fixed detectors", "portable leak detectors", "alarm controllers"],
  },
  {
    title: "Analysis",
    items: ["hydrogen analyzers", "dew point analyzers", "process analyzers"],
  },
  {
    title: "Process Support",
    items: ["dryers", "sampling systems", "conditioning panels", "purifiers"],
  },
];

const faqItems = [
  {
    question: "How do hydrogen needs differ across industries?",
    answer:
      "Different industries use hydrogen at different stages, so some need early leak detection while others need process analysis, conditioning, or transfer support.",
  },
  {
    question:
      "Why do some applications need sensors while others need analyzers?",
    answer:
      "Sensors are used for the sensing layer and fast detection, while analyzers are used when more detailed gas information such as purity, concentration, or dew point is required.",
  },
  {
    question: "What industries require fixed hydrogen monitoring?",
    answer:
      "Electrolyzer systems, battery rooms, refineries, storage zones, process plants, and hydrogen handling areas commonly require fixed monitoring.",
  },
  {
    question: "When is portable leak detection the better choice?",
    answer:
      "Portable leak detection is useful for maintenance checks, service work, field inspection, and situations where monitoring points change over time.",
  },
  {
    question: "Which hydrogen applications need gas drying or purification?",
    answer:
      "Applications that need stable gas quality, better moisture control, or cleaner downstream use often require drying, purification, and conditioning systems.",
  },
  {
    question: "Can hydrogen solutions be matched to different process stages?",
    answer:
      "Yes. Hydrogen solutions are often selected by stage, including production, transfer, process quality, and end-use operating conditions.",
  },
];

export default function IndustriesPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);
  const faqSchema = buildFaqSchema(faqItems);
  const pageSchema = buildWebPageSchema({
    title: "Hydrogen Solutions by Industry",
    description:
      "Explore hydrogen solutions by industry, including electrolyzers, fuel cells, battery rooms, refineries, manufacturing, storage, transport, and refueling applications.",
    path: "/industries",
    breadcrumbItems,
    about: [
      { "@type": "Thing", name: "Hydrogen industry applications" },
      { "@type": "Thing", name: "Electrolyzer monitoring" },
      { "@type": "Thing", name: "Hydrogen refueling safety" },
    ],
  });

  return (
    <main>
      <JsonLd data={[pageSchema, breadcrumbSchema, faqSchema]} />
      <Section className="overflow-hidden pt-10 md:pt-14">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">
              Industries
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                Hydrogen Solutions by Industry
              </h1>
              <p className="max-w-4xl text-lg leading-8 text-slate-600">
                Different industries use hydrogen in different ways, and each
                stage requires its own detection, monitoring, analysis, and
                process handling approach.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#explore-industries"
                className="inline-flex items-center justify-center rounded-full border border-sky-400 bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
              >
                Explore Applications
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-sky-200 bg-sky-50 px-6 py-3 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6 rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              How Hydrogen Needs Change Across Industries
            </h2>
            <p className="text-base leading-8 text-slate-700">
              In some industries, hydrogen must be detected early. In others,
              it must be monitored continuously. In process environments, it
              may also need analysis, conditioning, drying, purification,
              compression, or transfer support.
            </p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {overviewSteps.map(({ title, text, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-[1.5rem] border border-white/80 bg-white/90 p-5 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6" id="explore-industries">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Explore Industries
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {industries.map((industry) => (
                <div
                  key={industry.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {industry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {industry.oneLine}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {industry.stages}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {industry.needs}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {industry.related}
                  </p>
                  <Link
                    href="/hydrogen-solutions"
                    className="mt-5 inline-flex items-center text-sm font-semibold text-sky-700 transition hover:text-sky-900"
                  >
                    View related solutions
                  </Link>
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
              Hydrogen Needs by Stage
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {stageBlocks.map((block) => (
                <div
                  key={block.title}
                  className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {block.text}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {block.needs}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-8">
            {detailSections.map((section) => (
              <div
                key={section.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-slate-700">
                  {section.where}
                </p>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  {section.challenges}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {section.solutions.map((solution) => (
                    <span
                      key={solution}
                      className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800"
                    >
                      {solution}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              From Sensing to Process Support
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {capabilityColumns.map((column) => (
                <div
                  key={column.title}
                  className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {column.title}
                  </h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                    {column.items.map((item) => (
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
        <Container className="max-w-4xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              FAQ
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
        leftTitle="Tell Us Your Industry and Application"
        leftText="Request a hydrogen solution recommendation and talk to us about detection, monitoring, or process handling for your industry."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
