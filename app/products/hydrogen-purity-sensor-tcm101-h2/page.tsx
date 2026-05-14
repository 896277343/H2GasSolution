import { Container, Section } from "@/components/craft";
import { SendMessageSection } from "@/components/contact/send-message-section";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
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
  title: "TCM101-H2 Hydrogen Purity Sensor",
  description:
    "Explore the TCM101-H2 hydrogen purity sensor for hydrogen concentration monitoring, hydrogen leak sensing, and compact industrial hydrogen applications.",
  alternates: {
    canonical: "/products/hydrogen-purity-sensor-tcm101-h2",
  },
};

const heroPoints = [
  "No reference gas required",
  "Full-range hydrogen measurement",
  "Compact MEMS thermal conductivity sensor",
  "Flexible voltage configuration",
];

const applications = [
  "Hydrogen generators",
  "Hydrogen refueling stations",
  "Compressors",
  "Energy storage systems",
  "Industrial production equipment",
  "Compact hydrogen monitoring points",
];

const problems = [
  "Measures hydrogen concentration in compact equipment spaces where larger devices are difficult to install",
  "Helps monitor hydrogen changes quickly in production, refueling, compression, and storage environments",
  "Supports hydrogen leak sensing for equipment that needs continuous front-end concentration awareness",
  "Improves flexibility where users need a compact sensor instead of a complete detector or analyzer unit",
];

const features = [
  "Uses a self-developed MEMS-based miniature thermal conductivity sensor for hydrogen concentration measurement",
  "Measures single hydrogen concentration through the thermal conductivity relationship of binary mixed gases",
  "Supports a wide detection range and can cover hydrogen leak monitoring up to 10%Vol",
  "Compact size makes it suitable for installation in narrow equipment spaces and integrated systems",
  "Fast response helps users monitor hydrogen concentration changes in a timely way",
  "Long-term reliability is designed for extended service life and stable operation",
];

const specs = [
  { label: "Product name", value: "TCM101-H2 hydrogen purity sensor" },
  { label: "Detected gas", value: "Hydrogen gas (H2)" },
  { label: "Product type", value: "Compact hydrogen concentration and leak monitoring sensor" },
  {
    label: "Typical use",
    value:
      "Hydrogen concentration sensing and hydrogen leak monitoring for compact industrial and energy equipment",
  },
  { label: "Detection principle", value: "Thermal conductivity principle" },
  { label: "Sampling method", value: "Diffusion type" },
  { label: "Detection range", value: "(0.2 to 4) %Vol; (0.2 to 10) %Vol" },
  { label: "Measurement accuracy", value: "Plus or minus 5% F.S" },
  { label: "Repeatability", value: "Less than 2%" },
  { label: "Resolution", value: "0.01 %Vol" },
  { label: "Preheat time", value: "Less than 10 seconds" },
  { label: "Response time", value: "Less than 3 seconds" },
  { label: "Working voltage", value: "12 VDC, optional 24 VDC" },
  { label: "Power consumption", value: "Less than 1 W" },
];

const industries = [
  {
    title: "Hydrogen production",
    text: "Suitable for concentration sensing and leak awareness in hydrogen generator systems and related equipment.",
  },
  {
    title: "Hydrogen refueling",
    text: "Useful for compact hydrogen monitoring points inside refueling-related equipment and systems.",
  },
  {
    title: "Compression systems",
    text: "Helps monitor hydrogen concentration in compressors and connected hydrogen handling equipment.",
  },
  {
    title: "Energy storage",
    text: "Supports hydrogen leak monitoring in storage-linked systems where compact installation matters.",
  },
  {
    title: "Industrial production",
    text: "Fits industrial equipment that needs a small hydrogen sensor for ongoing concentration detection.",
  },
  {
    title: "Integrated OEM applications",
    text: "Well suited for equipment makers that need a compact hydrogen sensing module in custom designs.",
  },
];

const faqItems = [
  {
    question: "What is the TCM101-H2 used for?",
    answer:
      "The TCM101-H2 is used for hydrogen concentration measurement and hydrogen leak monitoring in compact industrial and energy applications.",
  },
  {
    question: "Does the TCM101-H2 need a reference gas?",
    answer:
      "No. It is positioned as a sensor that does not require reference gas for its measurement approach.",
  },
  {
    question: "What sensing principle does the TCM101-H2 use?",
    answer:
      "It uses a thermal conductivity sensing principle based on a MEMS miniature sensor design.",
  },
  {
    question: "Where can the TCM101-H2 be installed?",
    answer:
      "It can be installed in hydrogen generators, refueling stations, compressors, storage systems, and other compact equipment spaces.",
  },
  {
    question: "Is the TCM101-H2 a complete detector or a sensor component?",
    answer:
      "It is a sensor product intended for hydrogen sensing and integration, rather than a complete portable or fixed detector instrument.",
  },
];

const gallery = [
  "/products/tcm101-h2/tcm101-h2-1.jpg",
  "/products/tcm101-h2/tcm101-h2-2.jpg",
  "/products/tcm101-h2/tcm101-h2-3.jpg",
  "/products/tcm101-h2/tcm101-h2-4.jpg",
  "/products/tcm101-h2/tcm101-h2-5.jpg",
];

export default function Tcm101H2ProductPage() {
  const path = "/products/hydrogen-purity-sensor-tcm101-h2";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "TCM101-H2 Hydrogen Purity Sensor", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "TCM101-H2 Hydrogen Purity Sensor",
      description:
        "Explore the TCM101-H2 hydrogen purity sensor for hydrogen concentration monitoring, hydrogen leak sensing, and compact industrial hydrogen applications.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "TCM101-H2 Hydrogen Purity Sensor",
      description:
        "Compact hydrogen concentration sensing for hydrogen leak monitoring, integrated equipment, and industrial hydrogen applications.",
      path,
      images: gallery,
      category: "Hydrogen Purity Sensor",
      specs,
      keywords: ["Hydrogen purity sensor", "Hydrogen sensing layer"],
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
                  Hydrogen Purity Sensor
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Hydrogen Sensing Layer
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  TCM101-H2 Hydrogen Purity Sensor
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Compact hydrogen concentration sensing for hydrogen leak
                  monitoring, integrated equipment, and industrial hydrogen
                  applications.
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
                alt="TCM101-H2 hydrogen purity sensor"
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
              The TCM101-H2 is a compact hydrogen purity sensor independently
              designed and developed by our team. It uses a MEMS-based
              miniature thermal conductivity sensor to measure single hydrogen
              concentration through the thermal conductivity relationship of
              binary mixed gases. It is widely suited for hydrogen generators,
              hydrogen refueling stations, compressors, energy storage, and
              industrial production environments where compact hydrogen leak
              monitoring is needed.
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
                  <p className="text-base font-semibold text-slate-950">{item}</p>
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
              The TCM101-H2 fits into a complete hydrogen safety solution as a
              sensing-layer product. It can be integrated with fixed hydrogen
              detectors, hydrogen analyzers, alarm systems, and process
              monitoring equipment to provide early hydrogen concentration
              sensing inside broader hydrogen safety and control systems.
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the TCM101-H2 hydrogen purity sensor, including compact integration and sensing-layer application needs."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
