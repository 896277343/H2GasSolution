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
  title: "FC-H2 Fuel Cell Hydrogen Sensor",
  description:
    "Explore the FC-H2 fuel cell hydrogen sensor for low-concentration hydrogen sensing, fast response monitoring, and compact OEM integration.",
  alternates: {
    canonical: "/products/fuel-cell-hydrogen-sensor-fc-h2",
  },
};

const heroPoints = [
  "Fuel cell hydrogen sensing principle",
  "0 to 1000 ppm hydrogen detection",
  "Fast response under 60 seconds",
  "Compact 3 g sensor body",
];

const applications = [
  "Fuel cell system monitoring",
  "Compact hydrogen safety modules",
  "Battery and enclosure monitoring",
  "Portable gas detection devices",
  "OEM hydrogen sensing integration",
  "Low-concentration hydrogen monitoring",
];

const problems = [
  "Helps detect low-concentration hydrogen in compact devices and system modules where space is limited",
  "Supports early hydrogen awareness in equipment that needs stable repeatability and dependable small-signal sensing",
  "Improves hydrogen safety monitoring in enclosed or semi-enclosed product designs where accumulation risk matters",
  "Gives OEM and instrument developers a compact sensing option for hydrogen monitoring and alarm workflows",
];

const features = [
  "Uses a micro fuel cell sensing principle for low-concentration hydrogen measurement",
  "Supports fast hydrogen response with stated response time under 60 seconds",
  "Combines good sensitivity, linear output behavior, and repeatable performance for stable integration",
  "Offers wide operating temperature range for different industrial and equipment environments",
  "Designed with anti-interference and anti-poisoning characteristics for more reliable field use",
  "Uses a lightweight compact body that fits portable devices and embedded hydrogen safety designs",
];

const specs = [
  { label: "Product name", value: "FC-H2 fuel cell hydrogen sensor" },
  { label: "Detected gas", value: "Hydrogen gas (H2)" },
  { label: "Detection principle", value: "Micro fuel cell principle" },
  { label: "Range", value: "0 to 1000 ppm" },
  { label: "Maximum overload", value: "2000 ppm" },
  { label: "Sensitivity", value: "0.4 plus or minus 0.2 nA/ppm" },
  { label: "Response time", value: "Less than 60 s" },
  { label: "Measurement accuracy", value: "Plus or minus 3% F.S" },
  { label: "Lower detection limit", value: "1 ppm" },
  { label: "Repeatability", value: "3%" },
  { label: "Output linearity", value: "Linear" },
  { label: "Operating temperature", value: "-40 to 70 C" },
  { label: "Operating pressure", value: "Standard atmospheric pressure plus or minus 10%" },
  { label: "Operating humidity", value: "10 to 90% RH, non-condensing" },
  { label: "Service life", value: "6 years under normal use" },
  { label: "Warranty", value: "12 months" },
  { label: "Weight", value: "3 g" },
  { label: "Organic silicon poisoning", value: "No" },
];

const advantages = [
  {
    title: "Zero-consumption sensing",
    text: "The product material highlights zero-consumption operation, which supports compact low-burden integration in hydrogen sensing equipment.",
  },
  {
    title: "Fast response and high accuracy",
    text: "Built for hydrogen sensing tasks that need quick response behavior together with precise low-concentration monitoring.",
  },
  {
    title: "Anti-interference and anti-poisoning",
    text: "Designed to improve stability in real operating environments where background conditions can affect long-term sensor performance.",
  },
  {
    title: "Wide temperature range",
    text: "Suitable for use across a broad temperature window, helping developers match the sensor to more equipment environments.",
  },
  {
    title: "Strong repeatability and stability",
    text: "Intended for repeatable sensing performance in compact devices, alarm modules, and hydrogen monitoring equipment.",
  },
  {
    title: "Long service life",
    text: "The stated service life of 6 years under normal use helps reduce replacement frequency in embedded applications.",
  },
];

const dimensionHighlights = [
  { label: "Outer diameter", value: "13 plus or minus 0.2 mm" },
  { label: "Overall height", value: "About 11 mm" },
  { label: "Pin spacing", value: "7.5 mm nominal" },
];

const industries = [
  {
    title: "Fuel cell systems",
    text: "Suitable for hydrogen sensing points in fuel cell related safety and operating modules.",
  },
  {
    title: "OEM gas detectors",
    text: "Useful for compact detector designs that need a small hydrogen sensing core.",
  },
  {
    title: "Battery rooms and enclosures",
    text: "Can support low-concentration hydrogen awareness in enclosed monitoring applications.",
  },
  {
    title: "Hydrogen safety devices",
    text: "Fits product designs where hydrogen sensing needs to connect to broader alarm or control logic.",
  },
  {
    title: "Portable instruments",
    text: "Its light weight and compact size make it suitable for portable hydrogen monitoring designs.",
  },
  {
    title: "Integrated equipment",
    text: "Works well in embedded hydrogen sensing applications where space and weight are both limited.",
  },
];

const faqItems = [
  {
    question: "What is the FC-H2 used for?",
    answer:
      "The FC-H2 is used for low-concentration hydrogen sensing in compact equipment, safety modules, and hydrogen monitoring devices.",
  },
  {
    question: "What detection principle does the FC-H2 use?",
    answer:
      "It uses a micro fuel cell sensing principle for hydrogen measurement.",
  },
  {
    question: "What range does the FC-H2 support?",
    answer:
      "The stated measurement range is 0 to 1000 ppm, with a maximum overload of 2000 ppm.",
  },
  {
    question: "Is the FC-H2 suitable for embedded product designs?",
    answer:
      "Yes. Its compact structure and low weight make it suitable for embedded and OEM hydrogen sensing integration.",
  },
  {
    question: "Can the FC-H2 be used in fuel cell related applications?",
    answer:
      "Yes. Based on its product positioning, it is suitable for fuel cell related hydrogen sensing applications.",
  },
];

const gallery = ["/products/fc-h2/fc-h2-1.jpg"];

export default function FcH2ProductPage() {
  const path = "/products/fuel-cell-hydrogen-sensor-fc-h2";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "FC-H2 Fuel Cell Hydrogen Sensor", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "FC-H2 Fuel Cell Hydrogen Sensor",
      description:
        "Explore the FC-H2 fuel cell hydrogen sensor for low-concentration hydrogen sensing, fast response monitoring, and compact OEM integration.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "FC-H2 Fuel Cell Hydrogen Sensor",
      description:
        "Low-concentration hydrogen sensing for fuel cell systems, compact safety modules, and embedded equipment monitoring.",
      path,
      images: gallery,
      category: "Fuel Cell Hydrogen Sensor",
      specs,
      keywords: ["Hydrogen sensor", "Fuel cell hydrogen sensor"],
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
                  Fuel Cell Hydrogen Sensor
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Hydrogen Sensing Layer
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  FC-H2 Fuel Cell Hydrogen Sensor
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Compact low-concentration hydrogen sensing for fuel cell
                  related equipment, embedded safety devices, and OEM hydrogen
                  monitoring applications.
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
                alt="FC-H2 fuel cell hydrogen sensor"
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
              The FC-H2 is a compact hydrogen sensor built on a micro fuel cell
              principle for low-concentration hydrogen monitoring. Based on the
              product data, it combines fast response, good sensitivity, strong
              repeatability, and wide operating temperature support in a very
              small package. It is especially suitable for equipment makers and
              integrators that need a lightweight hydrogen sensing core for
              fuel cell related devices, portable instruments, and embedded
              safety designs.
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
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
              The key technical values below were converted from the original
              parameter image into a readable specification table so the page
              is easier to scan for both users and search systems.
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
              The FC-H2 uses a very compact round sensor body designed for
              embedded installation. The dimension drawing shows an outer
              diameter of about 13 mm, an overall height near 11 mm, and tight
              pin spacing suited for compact detector boards and OEM module
              layouts.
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
                  src="/products/fc-h2/fc-h2-dimensions.jpg"
                  alt="FC-H2 sensor dimensions"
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
              The FC-H2 fits into a complete hydrogen solution as a compact
              front-end sensing component. It can be integrated into portable
              hydrogen detectors, fixed monitoring products, control boards,
              and fuel cell related safety modules where early low-concentration
              hydrogen sensing is required.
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
        leftText="Contact us for quote support, datasheet requests, lead time, and product matching for the FC-H2 fuel cell hydrogen sensor, including OEM integration and compact device use."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
