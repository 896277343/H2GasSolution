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
  title: "NA1000MS Fixed Hydrogen Leak Monitoring System",
  description:
    "Explore the NA1000MS fixed hydrogen leak monitoring system for multi-point hydrogen concentration monitoring, alarm control, and industrial safety support.",
  alternates: {
    canonical: "/products/fixed-hydrogen-leak-monitoring-system-na1000ms",
  },
};

const heroPoints = [
  "Multi-channel hydrogen monitoring",
  "Up to 16 transmitters",
  "Real-time concentration and alarm display",
  "Fixed hydrogen safety support",
];

const applications = [
  "Hydrogen-cooled generators",
  "Generator neutral points",
  "Steam and excitation end oil return systems",
  "Internal cooling water tanks",
  "Hydrogen production and transfer points",
  "Centralized multi-point hydrogen monitoring",
];

const problems = [
  "Monitors hydrogen concentration across multiple fixed points from one central control system",
  "Helps operators detect and respond early when hydrogen concentration approaches preset alarm values",
  "Improves safety oversight in hydrogen-cooled generator units and other fixed hydrogen operating areas",
  "Supports centralized alarm management where portable inspection alone is not enough",
];

const features = [
  "Built from the NA1000MR multi-channel alarm controller and the NA1000DII hydrogen monitoring transmitter for centralized fixed monitoring",
  "Supports up to 16 transmitters for multi-point hydrogen concentration control and alarm management",
  "Uses a large TFT256 color LCD to display real-time hydrogen concentration and alarm status across multiple channels",
  "Provides dedicated sampling systems for generator neutral points, oil return systems, internal cooling water tanks, and other site-specific points",
  "Uses all-metal explosion-proof transmitter housing with Ex ia IIC T4 Ga protection",
  "Makes maintenance easier because the transmitter design allows replacement of core components during servicing",
];

const specs = [
  { label: "Product name", value: "NA1000MS fixed hydrogen leak monitoring system" },
  { label: "System composition", value: "NA1000MR multi-channel alarm controller and NA1000DII hydrogen monitoring transmitter" },
  { label: "Product type", value: "Fixed multi-channel hydrogen leak monitoring and alarm system" },
  {
    label: "Typical use",
    value:
      "Centralized fixed hydrogen concentration monitoring for hydrogen-cooled generator units and other hydrogen operating points",
  },
  { label: "Display", value: "TFT256 color LCD" },
  { label: "Input type", value: "1 to 8 two-wire channels, 4 to 20 mA transmitters, up to 16 channels" },
  { label: "Controller power consumption", value: "24 V, less than or equal to 0.48 W" },
  { label: "Connection method", value: "2-core shielded cable" },
  { label: "Output type", value: "1 to 8 channels of 4 to 20 mA current output, up to 16 channels" },
  { label: "Output impedance", value: "Less than 750 ohm" },
  { label: "Contact type", value: "Normally open" },
  { label: "Alarm output", value: "1 to 16 branch alarms and 1 general alarm" },
  { label: "Relay rating", value: "1 A, 30 VDC or 1 A, 250 VAC" },
  { label: "Alarm storage", value: "8000 alarm records" },
  { label: "Controller working voltage", value: "210 to 230 VAC, 50/60 Hz" },
  { label: "Installation", value: "Wall-mounted" },
  { label: "Controller dimensions", value: "440 mm x 330 mm x 130 mm" },
  { label: "Controller weight", value: "9.5 kg" },
  { label: "Transmitter detection range", value: "0 to 4 %, 0 to 100 %LEL" },
  { label: "Transmitter accuracy", value: "Plus or minus 2% F.S" },
  { label: "Sampling method", value: "Natural diffusion" },
  { label: "Ambient temperature", value: "-10 to 50 C" },
  { label: "Ambient humidity", value: "0 to 98 %RH" },
  { label: "Explosion-proof rating", value: "Ex ia IIC T4 Ga" },
  { label: "Transmitter working voltage", value: "24 VDC, power less than 1 W" },
];

const industries = [
  {
    title: "Power industry",
    text: "Suitable for hydrogen-cooled generator units and other fixed hydrogen monitoring points in power plants.",
  },
  {
    title: "Hydrogen production",
    text: "Supports centralized hydrogen concentration monitoring in fixed production and handling areas.",
  },
  {
    title: "Hydrogen transfer systems",
    text: "Useful for fixed-point monitoring where hydrogen pipelines, interfaces, and transfer areas must be watched continuously.",
  },
  {
    title: "Industrial process safety",
    text: "Helps manage hydrogen safety in fixed operating zones that need alarm outputs and centralized supervision.",
  },
  {
    title: "Equipment room monitoring",
    text: "Suitable for internal cooling water tanks, oil return systems, and other equipment-linked hydrogen points.",
  },
  {
    title: "High-standard projects",
    text: "Supports applications that need stable fixed monitoring, alarm storage, and multi-point control.",
  },
];

const faqItems = [
  {
    question: "What is the NA1000MS used for?",
    answer:
      "The NA1000MS is used for fixed multi-point hydrogen concentration monitoring and alarm control in hydrogen-related operating areas.",
  },
  {
    question: "Is the NA1000MS a portable detector?",
    answer:
      "No. The NA1000MS is a fixed monitoring system designed for centralized control of multiple monitoring points.",
  },
  {
    question: "How many transmitters can the system support?",
    answer:
      "The system can support up to 16 hydrogen monitoring transmitters.",
  },
  {
    question: "Where is the NA1000MS commonly used?",
    answer:
      "It is commonly used in hydrogen-cooled generator units, hydrogen system operating points, production areas, and fixed industrial hydrogen monitoring applications.",
  },
  {
    question: "What explosion-proof rating does the transmitter have?",
    answer:
      "The transmitter is designed with an Ex ia IIC T4 Ga explosion-proof rating.",
  },
];

const gallery = [
  "/products/na1000ms/na1000ms-1.jpg",
  "/products/na1000ms/na1000ms-2.jpg",
  "/products/na1000ms/na1000ms-3.jpg",
  "/products/na1000ms/na1000ms-4.jpg",
  "/products/na1000ms/na1000ms-5.jpg",
];

export default function Na1000msProductPage() {
  const path = "/products/fixed-hydrogen-leak-monitoring-system-na1000ms";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "NA1000MS Fixed Hydrogen Leak Monitoring System", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "NA1000MS Fixed Hydrogen Leak Monitoring System",
      description:
        "Explore the NA1000MS fixed hydrogen leak monitoring system for multi-point hydrogen concentration monitoring, alarm control, and industrial safety support.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "NA1000MS Fixed Hydrogen Leak Monitoring System",
      description:
        "Fixed hydrogen leak monitoring for continuous online safety coverage, multi-point monitoring, and alarm control support.",
      path,
      images: gallery,
      category: "Fixed Hydrogen Leak Monitoring System",
      specs,
      keywords: ["Fixed hydrogen detector", "Hydrogen leak monitoring system"],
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
                  Fixed Hydrogen Monitoring System
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Fixed Hydrogen Leak Detection
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  NA1000MS Fixed Hydrogen Leak Monitoring System
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Multi-channel fixed hydrogen concentration monitoring and
                  alarm control for safer hydrogen-cooled equipment and
                  industrial hydrogen applications.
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
                alt="NA1000MS fixed hydrogen leak monitoring system"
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
              The NA1000MS is a fixed multi-channel hydrogen leak monitoring
              system built for centralized hydrogen concentration control and
              alarm management. It is composed of the NA1000MR multi-channel
              alarm controller and the NA1000DII hydrogen monitoring
              transmitter. The system is designed to monitor hydrogen
              concentration within the lower explosive limit range in
              hydrogen-cooled generator units and other fixed hydrogen
              operating points, while displaying real-time readings and alarm
              status on a large color LCD.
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
              The NA1000MS fits into a complete hydrogen safety solution as a
              fixed monitoring and alarm platform for centralized control. It
              can work together with portable leak detectors, hydrogen
              analyzers, and process monitoring equipment to create layered
              protection across hydrogen production, transfer, and power
              industry applications.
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the NA1000MS fixed hydrogen leak monitoring system, including multi-point monitoring and alarm control requirements."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
