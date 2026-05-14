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
  title: "NA-1 Portable Hydrogen Leak Detector",
  description:
    "Explore the NA-1 portable hydrogen leak detector with dual-sensor detection, dual range measurement, fast response, and explosion-proof design for industrial hydrogen safety applications.",
  alternates: {
    canonical: "/products/portable-hydrogen-leak-detector-na-1",
  },
};

const heroPoints = [
  "Dual-sensor dual-range detection",
  "Fast response under 2 seconds",
  "ppm-level sensitivity and %Vol measurement",
  "Portable pump-suction inspection",
];

const applications = [
  "Electrolyzer systems",
  "Fuel cell applications",
  "Battery rooms",
  "Refineries and process plants",
  "Industrial process areas",
  "Storage and transfer zones",
];

const problems = [
  "Detects hydrogen leaks during maintenance and service workflows",
  "Helps identify gas accumulation risks before they become more serious",
  "Supports inspection in enclosed, equipment-dense, or process-sensitive areas",
  "Improves response speed during routine leak checks and on-site troubleshooting",
];

const features = [
  "Uses a dual-sensor detection design that combines small-range high sensitivity with large-range high accuracy",
  "Automatically switches between ppm-level trace leak measurement and lower explosive limit range hydrogen leak checking",
  "Supports automatic zero correction, peak detection, data hold, fast response, and fast return to zero",
  "Includes sound and light alarms with different alarm frequencies and manual mute support",
  "Provides LCD display with LED threshold indicators at 10 ppm, 100 ppm, 1000 ppm, and 1%Vol",
  "Powered by a large-capacity lithium battery with battery check and low-voltage warning",
];

const specs = [
  { label: "Product name", value: "NA-1 portable hydrogen leak detector" },
  { label: "Gas type", value: "Hydrogen gas (H2)" },
  { label: "Product type", value: "Portable handheld hydrogen leak detector" },
  {
    label: "Typical use",
    value:
      "Leak inspection, maintenance checks, and safety support for hydrogen-related equipment and operating areas",
  },
  { label: "Detection mode", value: "Dual-sensor detection with automatic range switching" },
  { label: "Detection range", value: "(0 to 1000) ppm; (0.1 to 4) %Vol" },
  { label: "Measurement method", value: "Pump suction, flow rate 200 ml/min" },
  { label: "Preheat time", value: "Less than 60 seconds" },
  { label: "Response time", value: "Less than 2 seconds" },
  { label: "Resolution", value: "1 ppm" },
  {
    label: "Measurement accuracy",
    value: "30% for (0 to 1000) ppm; plus or minus 5% F.S for (0.1 to 4) %Vol",
  },
  { label: "Alarm / indication", value: "Audible and visual alarm with LED threshold indication" },
  { label: "Power supply", value: "Lithium battery, 3.6 to 4.2 V" },
  { label: "Battery life", value: "Up to 6 hours" },
  { label: "Charger", value: "Input 100 to 240 VAC, 50/60 Hz, 0.2 A; output 5.0 V 400 mA" },
  { label: "Explosion-proof mark", value: "Ex ib IIC T3 Gb" },
  { label: "Applicable hazardous area", value: "Zone 1 and Zone 2" },
  { label: "Dimensions", value: "169 mm x 60 mm x 28 mm" },
  { label: "Weight", value: "400 g" },
  { label: "Portability", value: "Handheld portable use" },
];

const industries = [
  {
    title: "Hydrogen production",
    text: "Useful for spot leak checks around production equipment, gas output points, and operating systems.",
  },
  {
    title: "Electrolyzers",
    text: "Supports maintenance inspection near generation, separation, and balance-of-plant areas.",
  },
  {
    title: "Battery rooms",
    text: "Helps inspect enclosed or ventilation-linked areas where hydrogen accumulation may be a concern.",
  },
  {
    title: "Fuel cell systems",
    text: "Suitable for leak inspection around supply lines, compact systems, and operating modules.",
  },
  {
    title: "Storage and transport",
    text: "Supports portable checks near cylinders, tanks, transfer points, and hydrogen handling areas.",
  },
  {
    title: "Hydrogen-cooled generators",
    text: "Suitable for leak inspection around hydrogen-cooled generator units in power plant applications.",
  },
];

const faqItems = [
  {
    question: "What is the NA-1 portable hydrogen leak detector used for?",
    answer:
      "It is used for portable hydrogen leak inspection, maintenance checks, and industrial safety support in hydrogen applications.",
  },
  {
    question: "Where should a portable hydrogen leak detector be used?",
    answer:
      "It is commonly used around electrolyzers, fuel cell systems, battery rooms, process plants, storage zones, and transfer points.",
  },
  {
    question: "What is the difference between a detector and a sensor?",
    answer:
      "A sensor is the sensing element, while a detector is the finished device used by operators for reading, alarm, and inspection work.",
  },
  {
    question: "Can this product be used in battery rooms or electrolyzer systems?",
    answer:
      "Yes. Portable leak detection is useful in both battery-related environments and electrolyzer systems where spot inspection is needed.",
  },
  {
    question: "Is it suitable for portable leak inspection work?",
    answer:
      "Yes. The NA-1 is positioned as a handheld product for portable inspection, maintenance support, and on-site hydrogen leak checks.",
  },
];

const gallery = [
  "/products/na-1/na-1-1.jpg",
  "/products/na-1/na-1-2.jpg",
  "/products/na-1/na-1-3.jpg",
  "/products/na-1/na-1-4.jpg",
];

export default function Na1ProductPage() {
  redirect("/products/portable-hydrogen-leak-detector-na-1");
}

export function Na1ProductPageContent() {
  const path = "/products/portable-hydrogen-leak-detector-na-1";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "NA-1 Portable Hydrogen Leak Detector", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "NA-1 Portable Hydrogen Leak Detector",
      description:
        "Explore the NA-1 portable hydrogen leak detector with dual-sensor detection, dual range measurement, fast response, and explosion-proof design for industrial hydrogen safety applications.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "NA-1 Portable Hydrogen Leak Detector",
      description:
        "Portable hydrogen leak detection with dual-sensor, dual-range measurement for maintenance inspection and industrial hydrogen safety applications.",
      path,
      images: gallery,
      category: "Portable Hydrogen Leak Detector",
      specs,
      keywords: ["Portable hydrogen leak detector", "Portable hydrogen leak detection"],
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
                  Portable Hydrogen Leak Detector
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Portable Hydrogen Leak Detection
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  NA-1 Portable Hydrogen Leak Detector
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Portable hydrogen leak detection with dual-sensor,
                  dual-range measurement for maintenance inspection and
                  industrial hydrogen safety applications.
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
                alt="NA-1 portable hydrogen leak detector"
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
              The NA-1 is a handheld hydrogen leak detector designed for
              portable field inspection and maintenance work. It uses a
              dual-sensor detection mode to combine small-range high
              sensitivity with large-range high accuracy, making it suitable
              for both ppm-level trace leak checks and wider-range hydrogen
              leak measurement. It is well suited for hydrogen-cooled
              generators in power plants, hydrogen production stations, and
              hydrogen pipeline leak inspection where fast response and
              practical portability matter.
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
            <p className="text-sm leading-7 text-slate-600">
              Detailed specifications such as exact range, response time, alarm
              mode, and operating limits can be provided based on your required
              application and project scope.
            </p>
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
              The NA-1 can be used as part of a wider hydrogen safety solution
              together with fixed hydrogen sensors, gas analyzers, alarm
              systems, and process monitoring equipment. It is especially
              useful where portable inspection complements fixed monitoring or
              maintenance workflows. In hydrogen production, transfer, and
              power industry applications, it can serve as the front-line tool
              for on-site leak checking while fixed systems provide continuous
              monitoring.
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the NA-1 portable hydrogen leak detector, including dual-range leak detection requirements and hazardous-area application needs."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
