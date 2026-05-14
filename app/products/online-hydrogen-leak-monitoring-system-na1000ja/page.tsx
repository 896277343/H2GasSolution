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
  title: "NA1000JA Online Hydrogen Leak Monitoring System",
  description:
    "Explore the NA1000JA online hydrogen leak monitoring system for inner cooling water tank hydrogen concentration, leak volume monitoring, and hydrogen removal support.",
  alternates: {
    canonical: "/products/online-hydrogen-leak-monitoring-system-na1000ja",
  },
};

const heroPoints = [
  "Real-time hydrogen concentration monitoring",
  "Daily leak volume and exhaust tracking",
  "Built-in dehydrogenation support",
  "RS-485 data output",
];

const applications = [
  "Inner cooling water tanks",
  "Hydrogen-cooled generator systems",
  "Online hydrogen leak monitoring",
  "Hydrogen exhaust flow tracking",
  "DCS-connected safety systems",
  "Power industry hydrogen management",
];

const problems = [
  "Measures hydrogen concentration and leak volume in inner cooling water tank applications with continuous online monitoring",
  "Helps operators understand both real-time hydrogen content and daily leak volume instead of relying on concentration alone",
  "Reduces the impact of moisture and temperature on measurement through two-stage condensation pretreatment",
  "Supports hydrogen risk reduction with built-in nitrogen generation and dehydrogenation functionality",
];

const features = [
  "Combines the NA1000MR multi-channel alarm controller, NA1000A gas detector, remote gas flow meter, and dehydrogenation system",
  "Uses precise integration algorithms to calculate hydrogen leak volume from hydrogen concentration and exhaust flow data",
  "Displays real-time hydrogen concentration, daily hydrogen leak volume, and daily exhaust volume on the control system",
  "Supports history review for daily leak volume and leak records by date range or month",
  "Provides concentration alarms and leak-volume alarms, with DCS upload for real-time concentration and leakage data",
  "Includes two-stage condensation pretreatment and built-in nitrogen dehydrogenation support to help protect safe operation",
];

const specs = [
  { label: "Product name", value: "NA1000JA online hydrogen leak monitoring system" },
  { label: "Product type", value: "Online hydrogen leak volume and concentration monitoring system" },
  {
    label: "Typical use",
    value:
      "Online monitoring of hydrogen concentration, daily leak volume, and exhaust volume in inner cooling water tank applications",
  },
  { label: "Working voltage", value: "12 VDC" },
  { label: "Inlet pressure", value: "0.4 to 0.6 MPa" },
  { label: "Nitrogen generation flow", value: "0.5 to 1 L/min" },
  { label: "Output", value: "RS-485" },
  { label: "Ambient humidity", value: "0 to 85 %RH" },
  { label: "Ambient temperature", value: "-10 to +50 °C" },
  { label: "Dimensions", value: "505 mm x 320 mm x 130 mm" },
  { label: "Weight", value: "15 kg" },
  { label: "Hydrogen concentration capability", value: "Up to 20 %" },
  { label: "Concentration alarm points", value: "2 % and 10 %" },
  { label: "Leak volume alarm points", value: "0.3 m3/day and 5 m3/day" },
  { label: "Data functions", value: "Real-time display, storage, query, and DCS upload" },
];

const industries = [
  {
    title: "Power industry",
    text: "Designed for hydrogen-cooled generator systems and inner cooling water tank hydrogen safety management.",
  },
  {
    title: "Generator cooling systems",
    text: "Supports continuous hydrogen concentration and leak volume monitoring in cooling-linked hydrogen environments.",
  },
  {
    title: "DCS-integrated projects",
    text: "Useful for applications that need data upload of concentration and leakage values into control systems.",
  },
  {
    title: "Online safety monitoring",
    text: "Suitable for sites that require real-time alarm, data storage, and history review instead of periodic manual checks.",
  },
  {
    title: "Hydrogen removal management",
    text: "Supports operational safety with nitrogen-based dehydrogenation and gas circulation support.",
  },
  {
    title: "High-standard industrial applications",
    text: "Fits projects where online sampling, pretreatment, leak calculation, and alarm management are all required.",
  },
];

const faqItems = [
  {
    question: "What is the NA1000JA used for?",
    answer:
      "The NA1000JA is used for online monitoring of hydrogen concentration, hydrogen leak volume, and exhaust volume in inner cooling water tank applications.",
  },
  {
    question: "Can the NA1000JA calculate hydrogen leak volume?",
    answer:
      "Yes. It calculates hydrogen leak volume by combining hydrogen concentration data with exhaust flow data through an integrated algorithm.",
  },
  {
    question: "Does the system support real-time alarms?",
    answer:
      "Yes. It supports hydrogen concentration alarms and hydrogen leak-volume alarms based on preset thresholds.",
  },
  {
    question: "Does the NA1000JA support DCS connection?",
    answer:
      "Yes. The system supports data upload to DCS, including real-time concentration and leakage information.",
  },
  {
    question: "What additional process functions does the system include?",
    answer:
      "It includes condensation pretreatment and built-in nitrogen dehydrogenation support to help reduce hydrogen risk and improve measurement stability.",
  },
];

const gallery = [
  "/products/na1000ja/na1000ja-1.jpg",
  "/products/na1000ja/na1000ja-2.jpg",
  "/products/na1000ja/na1000ja-3.jpg",
  "/products/na1000ja/na1000ja-4.jpg",
];

export default function Na1000jaProductPage() {
  const path = "/products/online-hydrogen-leak-monitoring-system-na1000ja";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "NA1000JA Online Hydrogen Leak Monitoring System", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "NA1000JA Online Hydrogen Leak Monitoring System",
      description:
        "Explore the NA1000JA online hydrogen leak monitoring system for inner cooling water tank hydrogen concentration, leak volume monitoring, and hydrogen removal support.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "NA1000JA Online Hydrogen Leak Monitoring System",
      description:
        "Online hydrogen leakage monitoring for generator cooling-water applications, leak-volume tracking, and hydrogen removal support.",
      path,
      images: gallery,
      category: "Online Hydrogen Leak Monitoring System",
      specs,
      keywords: ["Hydrogen leak monitoring", "Online hydrogen monitoring"],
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
                  Online Hydrogen Leak Monitoring System
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Fixed Hydrogen Leak Detection
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  NA1000JA Online Hydrogen Leak Monitoring System
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Real-time online monitoring of hydrogen concentration, leak
                  volume, and exhaust data for inner cooling water tank
                  hydrogen safety applications.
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
                alt="NA1000JA online hydrogen leak monitoring system"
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
              The NA1000JA online hydrogen leak monitoring system is designed
              to measure hydrogen leak volume, hydrogen concentration, and
              hydrogen removal performance in inner cooling water tank
              applications. It combines the NA1000MR multi-channel alarm
              controller, NA1000A gas detector, remote gas flow meter, and a
              dehydrogenation system. By collecting concentration data and
              exhaust flow data together, it calculates and displays real-time
              tank hydrogen concentration, daily hydrogen leak volume, and
              daily exhaust volume for safer operation.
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
              The NA1000JA fits into a complete hydrogen safety solution as an
              online monitoring and process-support system. It works alongside
              hydrogen sensors, gas detectors, alarm controllers, and DCS
              systems to provide deeper visibility into hydrogen leak volume,
              concentration, and hydrogen removal performance in critical
              cooling and safety applications.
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the NA1000JA online hydrogen leak monitoring system, including online leak volume monitoring and DCS integration needs."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
