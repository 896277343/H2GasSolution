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
  title: "TCM200 Micro Hydrogen Concentration Detector",
  description:
    "Explore the TCM200 micro hydrogen concentration detector for compact hydrogen leak monitoring, fast response sensing, and flexible industrial integration.",
  alternates: {
    canonical: "/products/micro-hydrogen-concentration-detector-tcm200",
  },
};

const heroPoints = [
  "Compact micro hydrogen detector",
  "No reference gas required",
  "Fast response under 3 seconds",
  "Flexible analog or digital output",
];

const applications = [
  "Compact hydrogen leak monitoring",
  "Hydrogen generators",
  "Hydrogen refueling stations",
  "Compressors",
  "Energy storage systems",
  "Industrial integrated equipment",
];

const problems = [
  "Provides hydrogen concentration sensing in compact equipment spaces where larger detectors are difficult to install",
  "Helps users monitor hydrogen changes quickly in generators, compressors, storage, and refueling systems",
  "Supports both analog and digital integration for different equipment architectures",
  "Improves front-end hydrogen sensing where compact size, low power, and reliable protection are all important",
];

const features = [
  "Uses thermal conductivity sensing to measure hydrogen concentration without requiring reference gas",
  "Supports full-range hydrogen monitoring with optional ranges of 0.2 to 4 %Vol and 0.2 to 10 %Vol",
  "Provides flexible signal options including 4 to 20 mA, 0 to 5 V, RS-485, and CAN",
  "Supports wide operating temperature range and pressure compensation for changing industrial conditions",
  "Uses IP67 protection for demanding field and integrated equipment environments",
  "Combines compact size, low power consumption, and long service life for OEM and embedded applications",
];

const specs = [
  { label: "Product name", value: "TCM200 micro hydrogen concentration detector" },
  { label: "Detected gas", value: "Hydrogen gas (H2)" },
  { label: "Product type", value: "Compact hydrogen concentration detector" },
  { label: "Detection principle", value: "Thermal conductivity principle" },
  { label: "Sampling method", value: "Diffusion type" },
  { label: "Detection range", value: "0.2 to 4 %Vol; 0.2 to 10 %Vol" },
  { label: "Measurement error", value: "Plus or minus 5% F.S" },
  { label: "Repeatability", value: "Less than 2%" },
  { label: "Resolution", value: "0.01 %Vol" },
  { label: "Preheat time", value: "Less than 10 s" },
  { label: "Response time", value: "Less than 3 s (T90)" },
  { label: "Working voltage", value: "12 VDC (9 to 16 VDC); 24 VDC (9 to 32 VDC)" },
  { label: "Power consumption", value: "Less than 1 W" },
  { label: "Signal output", value: "4 to 20 mA, 0 to 5 V, RS-485, or CAN, one of four selectable" },
  { label: "Operating temperature", value: "-40 to +85 °C" },
  { label: "Storage temperature", value: "-40 to +105 °C" },
  { label: "Pressure compensation", value: "50 to 150 kPa" },
  { label: "Protection rating", value: "IP67" },
  { label: "Service life", value: "5 to 10 years" },
  { label: "Size", value: "82.6 mm x 90.58 mm x 25.9 mm" },
  { label: "Weight", value: "70 g" },
];

const pinRows = [
  {
    pin: "1",
    digital: "RS485A / CANH",
    analog: "4 to 20 mA / 0 to 5 V",
  },
  {
    pin: "2",
    digital: "RS485B / CANL",
    analog: "ONE BUS",
  },
  {
    pin: "3",
    digital: "VCC",
    analog: "VCC",
  },
  {
    pin: "4",
    digital: "GND",
    analog: "GND",
  },
];

const industries = [
  {
    title: "Hydrogen generators",
    text: "Suitable for compact hydrogen concentration monitoring in hydrogen production equipment.",
  },
  {
    title: "Hydrogen refueling",
    text: "Useful for compact monitoring points in hydrogen refueling station equipment and modules.",
  },
  {
    title: "Compressors",
    text: "Supports embedded hydrogen monitoring in compressor-related equipment and gas handling systems.",
  },
  {
    title: "Energy storage",
    text: "Fits compact hydrogen sensing tasks in storage-linked systems where equipment space is limited.",
  },
  {
    title: "Industrial equipment integration",
    text: "Well suited for OEM and embedded product development that needs analog or digital hydrogen sensing.",
  },
  {
    title: "Hydrogen safety modules",
    text: "Useful as a compact front-end sensing layer inside broader hydrogen safety and control systems.",
  },
];

const faqItems = [
  {
    question: "What is the TCM200 used for?",
    answer:
      "The TCM200 is used for compact hydrogen concentration detection and hydrogen leak monitoring in integrated industrial equipment.",
  },
  {
    question: "Does the TCM200 require reference gas?",
    answer:
      "No. It is presented as a detector that does not require reference gas for its sensing approach.",
  },
  {
    question: "What outputs does the TCM200 support?",
    answer:
      "It supports selectable outputs including 4 to 20 mA, 0 to 5 V, RS-485, and CAN.",
  },
  {
    question: "Is the TCM200 suitable for compact equipment spaces?",
    answer:
      "Yes. It is designed as a micro detector for narrow equipment spaces and embedded integration scenarios.",
  },
  {
    question: "What protection level does the TCM200 have?",
    answer:
      "It is rated IP67 for demanding equipment and industrial environments.",
  },
];

const gallery = ["/products/tcm200/tcm200-1.jpg", "/products/tcm200/tcm200-2.jpg"];

export default function Tcm200ProductPage() {
  const path = "/products/micro-hydrogen-concentration-detector-tcm200";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "TCM200 Micro Hydrogen Concentration Detector", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "TCM200 Micro Hydrogen Concentration Detector",
      description:
        "Explore the TCM200 micro hydrogen concentration detector for compact hydrogen leak monitoring, fast response sensing, and flexible industrial integration.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "TCM200 Micro Hydrogen Concentration Detector",
      description:
        "Compact hydrogen concentration detection for embedded equipment and flexible industrial integration.",
      path,
      images: gallery,
      category: "Micro Hydrogen Concentration Detector",
      specs,
      keywords: ["Micro hydrogen detector", "Compact hydrogen sensor"],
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
                  Micro Hydrogen Concentration Detector
                </span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  Hydrogen Sensing Layer
                </span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  TCM200 Micro Hydrogen Concentration Detector
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Compact hydrogen concentration detection for integrated
                  equipment, fast leak monitoring, and flexible analog or
                  digital system integration.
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
                alt="TCM200 micro hydrogen concentration detector"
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
              The TCM200 is a micro hydrogen concentration detector designed
              for compact hydrogen leak monitoring and embedded equipment
              integration. It uses thermal conductivity sensing, does not
              require reference gas, and supports both analog and digital
              output options. With compact size, low power consumption, wide
              temperature tolerance, and IP67 protection, it fits demanding
              hydrogen monitoring applications where space and integration
              flexibility matter.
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
          <div className="space-y-6 rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Dimensions and Pin Definition
            </h2>
            <p className="max-w-4xl text-base leading-8 text-slate-700">
              The TCM200 is designed for compact installation. According to the
              technical drawing, users can mount the detector with two `M6`
              screws. The detector body size is about `82.6 mm x 90.58 mm x
              25.9 mm`, with a compact low-profile structure suited to narrow
              equipment spaces.
            </p>
            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[16/9]">
                <Image
                  src="/products/tcm200/tcm200-dimensions.png"
                  alt="TCM200 dimensions and pin definition"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
              <table className="w-full">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="border-b border-r border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-900">
                      Pin
                    </th>
                    <th className="border-b border-r border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-900">
                      Digital Output Type
                    </th>
                    <th className="border-b border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-900">
                      Analog Output Type
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pinRows.map((row) => (
                    <tr key={row.pin}>
                      <td className="border-b border-r border-slate-200 px-4 py-3 text-sm text-slate-700">
                        {row.pin}
                      </td>
                      <td className="border-b border-r border-slate-200 px-4 py-3 text-sm text-slate-700">
                        {row.digital}
                      </td>
                      <td className="border-b border-slate-200 px-4 py-3 text-sm text-slate-700">
                        {row.analog}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
              The TCM200 fits into a complete hydrogen solution as a compact
              sensing-layer product. It can be integrated with fixed hydrogen
              detectors, portable hydrogen analyzers, alarm systems, and
              process monitoring equipment to provide front-end concentration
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
        leftText="Contact us for quote support, datasheet details, lead time, and product matching for the TCM200 micro hydrogen concentration detector, including compact integration and output interface requirements."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
