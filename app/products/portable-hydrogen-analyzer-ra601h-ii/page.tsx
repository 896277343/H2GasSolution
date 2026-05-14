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
  title: "RA601H (II) Portable Hydrogen Analyzer",
  description:
    "Explore the RA601H (II) portable hydrogen analyzer for hydrogen purity, humidity, oxygen content, and gas replacement measurement in hydrogen systems.",
  alternates: {
    canonical: "/products/portable-hydrogen-analyzer-ra601h-ii",
  },
};

const heroPoints = [
  "One-touch automatic measurement",
  "Hydrogen purity, humidity, and oxygen analysis",
  "Portable MEMS-based analyzer design",
  "Large data storage and USB support",
];

const applications = [
  "Hydrogen-cooled generator units",
  "Hydrogen production stations",
  "Hydrogen purity measurement",
  "Humidity and dew point checks",
  "Oxygen content monitoring",
  "Gas replacement process measurement",
];

const problems = [
  "Measures key hydrogen operating parameters beyond simple leak warning, including purity, humidity, and oxygen content",
  "Helps users verify gas replacement stages by checking carbon dioxide and oxygen content during switching processes",
  "Supports portable process analysis where fixed analyzers are not practical or where on-site confirmation is needed",
  "Improves field efficiency with one device for multiple hydrogen-related measurement tasks",
];

const features = [
  "Designed for hydrogen purity, humidity, oxygen content, and gas replacement analysis in operating hydrogen systems",
  "Introduces MEMS technology to reduce size and weight while improving response speed and measurement performance",
  "Supports environmental pressure measurement and hydrogen pressure input for automatic humidity pressure conversion",
  "Includes a built-in humidity drying protection unit and self-calibration support",
  "Offers large-capacity data storage, USB interface, start-up self-check, abnormal status reminder, and charging indication",
  "Uses ergonomic design with compact size and soft rubber backing for easier carrying and handling",
];

const specs = [
  { label: "Product name", value: "RA601H (II) portable hydrogen analyzer" },
  { label: "Product type", value: "Portable multi-parameter hydrogen analyzer" },
  {
    label: "Typical use",
    value:
      "Portable analysis of hydrogen purity, humidity, oxygen content, and gas replacement stages in hydrogen systems",
  },
  { label: "Purity measurement principle", value: "Micro thermal conductivity" },
  { label: "Purity measurement range", value: "H2/Air (90 to 100) %; CO2/H2 (0 to 100) %; CO2/Air (0 to 100) %" },
  { label: "Purity uncertainty", value: "Plus or minus 2% F.S" },
  { label: "Purity response time", value: "Less than or equal to 15 seconds" },
  { label: "Humidity measurement principle", value: "Resistive-capacitive principle" },
  { label: "Humidity range", value: "-80 to 20 °C" },
  { label: "Humidity uncertainty", value: "2 °C" },
  { label: "Humidity response time", value: "At 20 °C gas temperature: -60 to -20 °C, 5 s (63%), 10 s (90%); -20 to -60 °C, 45 s (63%), 10 min (90%)" },
  { label: "Oxygen measurement principle", value: "Electrochemical" },
  { label: "Oxygen range", value: "0 to 25 %" },
  { label: "Oxygen uncertainty", value: "Plus or minus 1% F.S" },
  { label: "Oxygen response time", value: "Less than or equal to 20 seconds" },
  { label: "Power supply", value: "AC/DC dual use, built-in lithium battery 6000 mAh, more than 8 hours" },
  { label: "Dimensions", value: "242 mm x 282 mm x 104 mm" },
  { label: "Weight", value: "4 kg" },
  { label: "Optional replacement gases", value: "CO2, N2, Ar, and others" },
];

const industries = [
  {
    title: "Power industry",
    text: "Suitable for hydrogen-cooled generator units that need portable hydrogen purity, humidity, and oxygen analysis.",
  },
  {
    title: "Hydrogen production",
    text: "Useful for portable gas quality checks in hydrogen production stations and operating equipment.",
  },
  {
    title: "Gas replacement operations",
    text: "Supports carbon dioxide and oxygen measurement during gas replacement stages in hydrogen-related systems.",
  },
  {
    title: "Maintenance and service",
    text: "Helps field personnel verify hydrogen operating conditions during routine checks and troubleshooting.",
  },
  {
    title: "Process support",
    text: "Provides portable process data where users need more than leak detection and require gas composition information.",
  },
  {
    title: "High-reliability projects",
    text: "Suitable for applications that need portable multi-parameter hydrogen analysis with data storage and repeatable operation.",
  },
];

const faqItems = [
  {
    question: "What is the RA601H (II) used for?",
    answer:
      "The RA601H (II) is used for portable measurement of hydrogen purity, humidity, oxygen content, and gas replacement conditions in hydrogen systems.",
  },
  {
    question: "Is the RA601H (II) a leak detector?",
    answer:
      "No. It is a portable analyzer designed for gas composition and condition measurement rather than simple leak alarm detection.",
  },
  {
    question: "What parameters can the RA601H (II) measure?",
    answer:
      "It can measure hydrogen purity, humidity, oxygen content, and gas replacement-related components such as carbon dioxide and oxygen.",
  },
  {
    question: "Where is the RA601H (II) commonly used?",
    answer:
      "It is commonly used in hydrogen-cooled generator units, hydrogen production stations, and other hydrogen operating systems that need portable gas analysis.",
  },
  {
    question: "Does the analyzer support data storage?",
    answer:
      "Yes. It includes large-capacity data storage and a USB interface for data-related functions.",
  },
];

const gallery = [
  "/products/ra601h-ii/ra601h-ii-1.jpg",
  "/products/ra601h-ii/ra601h-ii-2.jpg",
  "/products/ra601h-ii/ra601h-ii-3.jpg",
  "/products/ra601h-ii/ra601h-ii-4.jpg",
];

export default function Ra601hIiProductPage() {
  const path = "/products/portable-hydrogen-analyzer-ra601h-ii";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "RA601H (II) Portable Hydrogen Analyzer", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "RA601H (II) Portable Hydrogen Analyzer",
      description:
        "Explore the RA601H (II) portable hydrogen analyzer for hydrogen purity, humidity, oxygen content, and gas replacement measurement in hydrogen systems.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "RA601H (II) Portable Hydrogen Analyzer",
      description:
        "Portable hydrogen analysis for hydrogen purity, humidity, oxygen content, and gas replacement checks in field workflows.",
      path,
      images: gallery,
      category: "Portable Hydrogen Analyzer",
      specs,
      keywords: ["Portable hydrogen analyzer", "Hydrogen analysis layer"],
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
                  Portable Hydrogen Analyzer
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Hydrogen Analysis Layer
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  RA601H (II) Portable Hydrogen Analyzer
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Portable multi-parameter hydrogen analysis for purity,
                  humidity, oxygen content, and gas replacement measurement in
                  hydrogen systems.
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
                alt="RA601H (II) portable hydrogen analyzer"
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
              The RA601H (II) is a portable hydrogen analyzer designed for
              measurement of hydrogen purity, humidity, oxygen content, and
              carbon dioxide or oxygen content during gas replacement stages.
              It is mainly used in hydrogen-cooled generator units and
              hydrogen production station equipment during normal operation.
              By introducing MEMS technology, it reduces size and weight while
              providing faster response and more accurate measurement for
              portable process analysis.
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
              The RA601H (II) fits into a complete hydrogen solution as a
              portable analysis tool used alongside sensors, fixed detectors,
              alarm systems, and process monitoring equipment. It is especially
              valuable when users need portable confirmation of hydrogen
              purity, humidity, oxygen content, or gas replacement status in
              the field.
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the RA601H (II) portable hydrogen analyzer, including purity, humidity, oxygen, and gas replacement measurement needs."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
