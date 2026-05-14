import { Container, Section } from "@/components/craft";
import { SendMessageSection } from "@/components/contact/send-message-section";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductGallery } from "@/components/products/product-gallery";
import { CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "PDM300 Industrial Hydrogen Concentration Sensor",
  description:
    "Explore the PDM300 industrial hydrogen concentration sensor for online hydrogen process monitoring, high-temperature high-humidity operation, and oxygen-free hydrogen detection.",
  alternates: {
    canonical: "/products/industrial-hydrogen-concentration-sensor-pdm300",
  },
};

const heroPoints = [
  "Industrial hydrogen concentration sensing",
  "Oxygen-free hydrogen detection",
  "High-temperature and high-humidity tolerance",
  "RS-485 or 4 to 20 mA output",
];

const applications = [
  "Natural gas hydrogen blending",
  "Ammonia cracking hydrogen production",
  "Methanol hydrogen production",
  "Online industrial hydrogen process monitoring",
  "High-temperature hydrogen environments",
  "High-humidity hydrogen detection",
];

const problems = [
  "Detects hydrogen in complex industrial process conditions where strong selectivity and low cross-interference are important",
  "Supports hydrogen monitoring even in oxygen-free environments where some conventional sensing methods may be limited",
  "Helps users monitor hydrogen reliably in high-temperature and high-humidity process applications",
  "Improves online hydrogen process visibility for industrial hydrogen production systems",
];

const features = [
  "Uses a palladium alloy thin-film sensing principle with strong hydrogen selectivity and no cross-interference from other gases",
  "Supports hydrogen detection without oxygen participation in the sensing reaction",
  "Can work accurately and reliably in saturated water vapor and is not affected by condensation water",
  "Can even tolerate immersion in liquid water in demanding process environments",
  "Supports customizable hydrogen concentration range selection for process needs",
  "Uses non-consumable core components for long service life up to 10 years",
];

const specs = [
  {
    label: "Product name",
    value: "PDM300 industrial hydrogen concentration sensor",
  },
  { label: "Detected gas", value: "Hydrogen gas (H2)" },
  {
    label: "Product type",
    value: "Industrial online hydrogen concentration sensor",
  },
  {
    label: "Detection principle",
    value: "Palladium alloy thin-film principle",
  },
  { label: "Range", value: "0 to 20 %Vol, customizable" },
  { label: "Measurement error", value: "Plus or minus 2% F.S" },
  { label: "Repeatability", value: "Less than 2%" },
  { label: "Preheat time", value: "Less than 5 s" },
  { label: "Sampling method", value: "Pipeline type" },
  { label: "Working voltage", value: "12 VDC" },
  { label: "Power consumption", value: "Less than 1 W" },
  { label: "Signal output", value: "RS-485 or 4 to 20 mA" },
  { label: "Operating temperature", value: "-40 to 70 C" },
  { label: "Storage temperature", value: "-40 to 105 C" },
  { label: "Service life", value: "10 years" },
  { label: "Response time", value: "Less than 30 s" },
  { label: "Dimensions", value: "142 mm x 43 mm x 43 mm" },
  { label: "Weight", value: "165 g" },
];

const advantages = [
  {
    title: "Flexible range configuration",
    text: "Supports industrial hydrogen concentration monitoring with customizable range selection based on actual process requirements.",
  },
  {
    title: "High hydrogen selectivity",
    text: "Offers strong selectivity for hydrogen and avoids cross-interference from other gases in mixed industrial environments.",
  },
  {
    title: "Harsh-environment tolerance",
    text: "Suitable for demanding hydrogen applications involving heat, humidity, saturated vapor, and condensation-prone operating conditions.",
  },
  {
    title: "Long service life",
    text: "Uses non-consumable core components and is designed for long-term use with service life up to 10 years.",
  },
];

const dimensionHighlights = [
  { label: "Overall size", value: "142 mm x 43 mm x 43 mm" },
  { label: "Structure type", value: "Compact inline pipeline body" },
  { label: "Integration", value: "Designed for fixed industrial process installation" },
];

const industries = [
  {
    title: "Natural gas hydrogen blending",
    text: "Suitable for online hydrogen concentration monitoring in blended gas process environments.",
  },
  {
    title: "Ammonia cracking hydrogen production",
    text: "Useful for industrial hydrogen monitoring in ammonia cracking process systems.",
  },
  {
    title: "Methanol hydrogen production",
    text: "Supports online hydrogen process monitoring in methanol reforming and hydrogen generation applications.",
  },
  {
    title: "Industrial hydrogen process control",
    text: "Fits fixed online hydrogen monitoring tasks in process systems where oxygen-free detection matters.",
  },
  {
    title: "High-humidity hydrogen environments",
    text: "Performs reliably in saturated water vapor and condensation-prone conditions.",
  },
  {
    title: "High-temperature industrial systems",
    text: "Suitable for harsh process conditions where stronger environmental tolerance is required.",
  },
];

const faqItems = [
  {
    question: "What is the PDM300 used for?",
    answer:
      "The PDM300 is used for industrial online hydrogen concentration monitoring in complex process environments.",
  },
  {
    question: "Can the PDM300 detect hydrogen without oxygen?",
    answer:
      "Yes. One of its key advantages is hydrogen detection in oxygen-free environments.",
  },
  {
    question: "What makes the PDM300 suitable for harsh process conditions?",
    answer:
      "It offers strong selectivity, no cross-interference, high-temperature and high-humidity tolerance, and resistance to condensation effects.",
  },
  {
    question: "What outputs does the PDM300 support?",
    answer: "It supports RS-485 and 4 to 20 mA signal output options.",
  },
  {
    question: "What is the sensing principle of the PDM300?",
    answer:
      "It uses a palladium alloy thin-film sensing principle for hydrogen concentration detection.",
  },
];

const gallery = [
  "/products/pdm300/pdm300-1.jpg",
  "/products/pdm300/pdm300-2.jpg",
  "/products/pdm300/pdm300-3.jpg",
  "/products/pdm300/pdm300-4.jpg",
];

export default function Pdm300ProductPage() {
  const path = "/products/industrial-hydrogen-concentration-sensor-pdm300";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "PDM300 Industrial Hydrogen Concentration Sensor", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "PDM300 Industrial Hydrogen Concentration Sensor",
      description:
        "Explore the PDM300 industrial hydrogen concentration sensor for online hydrogen process monitoring, high-temperature high-humidity operation, and oxygen-free hydrogen detection.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "PDM300 Industrial Hydrogen Concentration Sensor",
      description:
        "Industrial online hydrogen concentration sensing for harsh environments and continuous process monitoring.",
      path,
      images: gallery,
      category: "Industrial Hydrogen Concentration Sensor",
      specs,
      keywords: ["Industrial hydrogen sensor", "Hydrogen sensing layer"],
    }),
  ];

  return (
    <main>
      <JsonLd data={schemas} />
      <Section className="overflow-hidden pb-3 pt-10 md:pb-4 md:pt-14">
        <Container className="max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">
                  Industrial Hydrogen Concentration Sensor
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Hydrogen Sensing Layer
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  PDM300 Industrial Hydrogen Concentration Sensor
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Industrial hydrogen concentration sensing for online process
                  monitoring in complex, high-temperature, high-humidity, and
                  oxygen-free hydrogen environments.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {heroPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 rounded-[1.25rem] border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-sky-700" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-sky-400 bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
                >
                  Request Quote
                </Link>
                <Link
                  href="/pdf/h2gassolution.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-sky-200 bg-sky-50 px-6 py-3 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100"
                >
                  Download Datasheet
                </Link>
              </div>
            </div>

            <div className="lg:pl-1">
              <ProductGallery
                images={gallery}
                alt="PDM300 industrial hydrogen concentration sensor"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-3 md:py-4">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Overview
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              The PDM300 industrial hydrogen concentration sensor uses the
              strong hydrogen selectivity of palladium alloy to enable hydrogen
              detection under complex industrial process conditions. It offers
              good selectivity, no cross-interference, no need for oxygen to
              participate in the sensing reaction, and long service life. Its
              technical advantage is especially strong in harsh process
              environments, because it can detect hydrogen accurately and
              reliably in saturated water vapor, is not affected by condensed
              water, and can even tolerate liquid water immersion.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="py-2 md:py-3">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Key Applications
            </h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {applications.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-base font-semibold text-slate-950">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-2 md:py-3">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Problems It Solves
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {problems.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"
                >
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-1 h-5 w-5 text-sky-700" />
                    <p className="text-sm leading-7 text-slate-700">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-2 md:py-3">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Product Advantages
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {advantages.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm leading-7 text-slate-700">
                In practical use, these advantages make the PDM300 a better fit
                for hydrogen process lines that need stable online sensing,
                strong gas selectivity, and dependable performance in
                moisture-heavy or oxygen-free conditions.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-2 md:py-3">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Key Features
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {features.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <Wrench className="mt-1 h-5 w-5 text-sky-700" />
                    <p className="text-sm leading-7 text-slate-700">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-3 md:py-4">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Technical Specifications
            </h2>
            <p className="max-w-4xl text-base leading-8 text-slate-700">
              The core sensing, electrical, and installation parameters are
              summarized below for easier review. The original parameter images
              have been converted into a cleaner table and supporting text so
              the page stays easier to scan.
            </p>
            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
              <div className="grid md:grid-cols-2">
                {specs.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-slate-200 px-5 py-4 last:border-b-0"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-800">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Sensing principle
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Palladium alloy thin-film sensing supports hydrogen
                  concentration monitoring with oxygen-free detection behavior.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Process integration
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Pipeline-type installation with RS-485 or 4 to 20 mA output
                  makes the sensor easier to connect with plant monitoring and
                  control systems.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Operating fit
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Low power demand, fast preheat, and strong environmental
                  tolerance support long-term fixed use in industrial hydrogen
                  applications.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-3 md:py-4">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-6 rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Dimensions
            </h2>
            <p className="max-w-4xl text-base leading-8 text-slate-700">
              The PDM300 uses a pipeline-type structure with a compact
              cylindrical body. Based on the dimension drawing, the overall
              size is about 142 mm x 43 mm x 43 mm, which makes it suitable for
              fixed industrial process integration where inline hydrogen
              sensing is needed without taking much installation space.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {dimensionHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-white/70 bg-white/80 p-5 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-800">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm md:p-6">
              <div className="relative mx-auto aspect-[16/8] w-full max-w-4xl">
                <Image
                  src="/products/pdm300/pdm300-dimensions.jpg"
                  alt="PDM300 structural dimensions"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-3 md:py-4">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              How It Fits Into a Complete Solution
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-slate-700">
              The PDM300 fits into a complete hydrogen solution as an
              industrial sensing-layer product for online process monitoring.
              It can be integrated with fixed hydrogen leak monitoring systems,
              hydrogen analyzers, process control units, and safety alarm
              systems to provide front-end hydrogen concentration data in
              demanding industrial hydrogen environments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/hydrogen-solutions"
                className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100"
              >
                Hydrogen Solutions
              </Link>
              <Link
                href="/hydrogen-gas"
                className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100"
              >
                Hydrogen Gas Guide
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100"
              >
                Industry Applications
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-2 md:py-3">
        <Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Industries
            </h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {industries.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-2 md:py-3">
        <Container className="max-w-4xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="space-y-4">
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
        leftTitle="Tell Us Your Hydrogen Application"
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the PDM300 industrial hydrogen concentration sensor, including industrial process monitoring and harsh-environment application needs."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
