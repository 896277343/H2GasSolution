import { Container, Section } from "@/components/craft";
import { SendMessageSection } from "@/components/contact/send-message-section";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProductGallery } from "@/components/products/product-gallery";
import { CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "NA-8 Hydrogen Gas Detection Alarm Instrument",
  description:
    "Explore the NA-8 hydrogen gas detection alarm instrument for high-position hydrogen inspection, elevated leak checking, and industrial safety applications.",
  alternates: {
    canonical: "/products/portable-hydrogen-leak-detector-na-8",
  },
};

const heroPoints = [
  "High-position hydrogen inspection",
  "6 m telescopic probe rod",
  "Detection reach up to 8 m",
  "Catalytic combustion sensing",
];

const applications = [
  "Hydrogen-cooled generators",
  "Hydrogen coolers and dryers",
  "Circulation fan areas",
  "Hydrogen system pipe joints and flanges",
  "Elevated process equipment",
  "Hard-to-reach hydrogen inspection points",
];

const problems = [
  "Detects hydrogen leakage at elevated positions where standard handheld leak detectors are difficult to use",
  "Helps inspect flanges, connectors, and hydrogen system joints that are beyond normal reach",
  "Improves safety checks around hydrogen coolers, dryers, circulation fans, and other raised equipment",
  "Supports faster leak confirmation in high-position inspection workflows across hydrogen systems",
];

const features = [
  "Uses a high-performance catalytic combustion sensor for fast response, good measuring accuracy, and long service life",
  "Includes a telescopic probe rod that helps users inspect hydrogen system flanges and interfaces at high positions",
  "Supports elevated inspection up to 8 meters under normal handheld use conditions",
  "Uses an OLED self-luminous display with high brightness, low power consumption, and good viewing from different angles",
  "Allows adjustable calibration gas concentration and supports automatic or manual storage and lookup of measurement data",
  "Includes over-range self-protection to help protect the sensor during demanding field use",
];

const specs = [
  { label: "Product name", value: "NA-8 hydrogen gas detection alarm instrument" },
  { label: "Detected gas", value: "Hydrogen gas (H2)" },
  { label: "Product type", value: "Portable high-position hydrogen gas detector and alarm instrument" },
  {
    label: "Typical use",
    value:
      "Elevated hydrogen leak inspection for hydrogen system joints, flanges, coolers, dryers, fans, and other hard-to-reach points",
  },
  { label: "Detection range", value: "(0 to 100) %LEL" },
  { label: "Low and high alarm range", value: "Low: 10 to 25 %LEL; High: 25 to 80 %LEL" },
  { label: "Detection method", value: "Diffusion type" },
  { label: "Detection principle", value: "Catalytic combustion principle" },
  { label: "Response time", value: "Less than 30 seconds" },
  { label: "Measurement accuracy", value: "Less than or equal to plus or minus 5% F.S" },
  { label: "Operation", value: "Touch keys" },
  { label: "Display", value: "OLED self-luminous display" },
  { label: "Working temperature", value: "-20 to 55 °C" },
  { label: "Ambient humidity", value: "0 to 95 %RH, non-condensing" },
  { label: "Storage temperature", value: "0 to 40 °C" },
  { label: "Probe rod", value: "Telescopic rod, 6 m" },
  { label: "Reach height", value: "Up to 8 m during handheld inspection" },
  { label: "Weight", value: "Less than 1 kg" },
];

const industries = [
  {
    title: "Power plants",
    text: "Suitable for hydrogen-cooled generator systems and other elevated hydrogen equipment inspection points.",
  },
  {
    title: "Hydrogen production",
    text: "Helps inspect elevated connections, interfaces, and hydrogen handling points in production systems.",
  },
  {
    title: "Hydrogen pipeline systems",
    text: "Supports leak checks at high-position joints, flanges, and pipe interfaces that are difficult to access.",
  },
  {
    title: "Industrial processing",
    text: "Useful where hydrogen detection is needed around raised process equipment and operating structures.",
  },
  {
    title: "Maintenance inspection",
    text: "Designed for field personnel who need portable inspection tools for elevated leak checking.",
  },
  {
    title: "High-standard safety checks",
    text: "Supports routine and targeted hydrogen safety checks where normal handheld detectors may not reach.",
  },
];

const faqItems = [
  {
    question: "What is the NA-8 used for?",
    answer:
      "The NA-8 is used for high-position hydrogen leak detection and alarm inspection in industrial hydrogen systems.",
  },
  {
    question: "What makes the NA-8 different from a normal handheld detector?",
    answer:
      "Its telescopic probe rod allows users to inspect elevated hydrogen points that standard handheld detectors usually cannot reach easily.",
  },
  {
    question: "Where can the NA-8 be used?",
    answer:
      "It can be used around hydrogen-cooled generators, hydrogen coolers, dryers, circulation fans, pipe joints, flanges, and other raised hydrogen system points.",
  },
  {
    question: "Is the NA-8 suitable for power industry hydrogen inspection?",
    answer:
      "Yes. It is especially suitable for elevated inspection points in hydrogen-related power industry applications.",
  },
  {
    question: "What sensing principle does the NA-8 use?",
    answer:
      "The NA-8 uses a catalytic combustion sensing principle for hydrogen detection.",
  },
];

const gallery = [
  "/products/na-8/na-8-1.jpg",
  "/products/na-8/na-8-2.jpg",
  "/products/na-8/na-8-3.jpg",
];

export default function Na8ProductPage() {
  redirect("/products/portable-hydrogen-leak-detector-na-8");
}

export function Na8ProductPageContent() {
  const path = "/products/portable-hydrogen-leak-detector-na-8";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "NA-8 Hydrogen Gas Detection Alarm Instrument", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "NA-8 Hydrogen Gas Detection Alarm Instrument",
      description:
        "Explore the NA-8 hydrogen gas detection alarm instrument for high-position hydrogen inspection, elevated leak checking, and industrial safety applications.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "NA-8 Hydrogen Gas Detection Alarm Instrument",
      description:
        "Portable hydrogen detection and alarm support for elevated leak inspection, hard-to-reach hydrogen systems, and industrial safety applications.",
      path,
      images: gallery,
      category: "Portable High-Position Hydrogen Detector",
      specs,
      keywords: ["Portable hydrogen detector", "High-position hydrogen inspection"],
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
                  Portable High-Position Hydrogen Detector
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Portable Hydrogen Leak Detection
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  NA-8 Hydrogen Gas Detection Alarm Instrument
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Portable hydrogen detection and alarm support for elevated
                  leak inspection, hard-to-reach hydrogen systems, and
                  industrial safety applications.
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
                alt="NA-8 hydrogen gas detection alarm instrument"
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
              The NA-8 is a hydrogen gas detection alarm instrument designed
              for elevated hydrogen inspection. It uses a high-sensitivity
              sensor and a 6-meter telescopic probe rod, allowing operators to
              inspect hydrogen points up to 8 meters high during normal
              handheld use. It is especially suitable for hydrogen coolers,
              dryers, circulation fans, oil-water detectors, and hydrogen
              system pipe joints or interfaces that are difficult for ordinary
              leak detectors to reach.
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
              The NA-8 can be used as part of a wider hydrogen safety solution
              together with fixed hydrogen sensors, gas analyzers, alarm
              systems, and process monitoring equipment. It is especially
              valuable where elevated leak inspection is needed alongside
              continuous fixed monitoring, such as in hydrogen-cooled
              generator systems, hydrogen production stations, and industrial
              hydrogen transfer equipment.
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the NA-8 hydrogen gas detection alarm instrument, especially for elevated hydrogen inspection and hard-to-reach leak points."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
