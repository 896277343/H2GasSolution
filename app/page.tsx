import { Container, Section } from "@/components/craft";
import { JsonLd } from "@/components/seo/json-ld";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Eye,
  Factory,
  Gauge,
  HardHat,
  ShieldCheck,
  Siren,
} from "lucide-react";

const authoritySources = [
  {
    title: "U.S. Department of Energy: Hydrogen Fuel Basics",
    href: "https://www.energy.gov/cmei/fuels/hydrogen-fuel-basics",
  },
  {
    title: "U.S. Department of Energy: Safety, Codes and Standards Basics",
    href: "https://www.energy.gov/cmei/fuels/safety-codes-and-standards-basics",
  },
  {
    title: "OSHA: Hydrogen Fuel Cells",
    href: "https://www.osha.gov/green-jobs/hydrogen",
  },
];

const productCards = [
  {
    title: "Sensing Layer",
    description:
      "Core hydrogen sensors and sensing units for vehicles, equipment, pipelines, and industrial systems.",
    icon: Eye,
  },
  {
    title: "Detection and Alarm Layer",
    description:
      "Portable detectors, fixed instruments, and alarm control systems for leak monitoring, warning, and daily safety checks.",
    icon: Siren,
  },
  {
    title: "Analysis and Quality Control Layer",
    description:
      "Online analyzers and sample conditioning units for hydrogen concentration, purity, dew point, and process gas quality.",
    icon: Gauge,
  },
];

const solutionPoints = [
  "Core sensors for the sensing layer",
  "Finished leak detectors, alarm units, and control panels",
  "Online analyzers for hydrogen, dew point, oxygen-in-hydrogen, and hydrogen-in-oxygen",
  "Sample conditioning, drying, pressure control, and flow control for stable analysis",
];

const industryCards = [
  "Hydrogen production",
  "Hydrogen refueling stations",
  "Power and utility industry",
  "Nuclear, petrochemical, and industrial plants",
];

const trustPoints = [
  {
    title: "Nearly 30 years of experience",
    text: "Founded in 1997, we bring long-term manufacturing and product development experience in gas detection and analysis equipment.",
    icon: Factory,
  },
  {
    title: "Complete hydrogen product line",
    text: "We cover sensors, leak detection devices, analyzers, control systems, and sample conditioning units in one portfolio.",
    icon: BadgeCheck,
  },
  {
    title: "Strong power industry background",
    text: "We support high-reliability hydrogen safety and analysis work in demanding power industry applications.",
    icon: ShieldCheck,
  },
  {
    title: "Qualified for nuclear supply systems",
    text: "We hold qualified supplier status with major nuclear groups in China, including CNNC, CGN, and SNPTC, and can support nuclear-related and other high-reliability applications.",
    icon: HardHat,
  },
];

export default function Home() {
  const breadcrumbItems = [{ name: "Home", path: "/" }];
  const homeSchema = buildWebPageSchema({
    title: "H2 Gas Solution | Full Life-Cycle Hydrogen Gas Solutions Provider",
    description:
      "Relations Instruments helps industrial teams use hydrogen more safely with sensors, leak detection, analyzers, process control, and hydrogen handling systems.",
    path: "/",
    breadcrumbItems,
    about: [
      { "@type": "Thing", name: "Hydrogen gas safety" },
      { "@type": "Thing", name: "Hydrogen leak detection" },
      { "@type": "Thing", name: "Hydrogen gas analysis" },
    ],
  });
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

  return (
    <main>
      <JsonLd data={[homeSchema, breadcrumbSchema]} />
      <Section className="overflow-hidden pt-10 md:pt-16">
        <Container className="relative">
          <div className="absolute inset-x-12 top-0 -z-10 h-64 rounded-full bg-blue-500/18 blur-3xl" />
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="space-y-5">
                <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                  A full life-cycle hydrogen gas solutions provider with 30
                  years of manufacturing experience.
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Relations Instruments helps customers manage hydrogen safety
                  and process analysis with core sensors, leak detection
                  devices, online analyzers, control systems, and sample
                  conditioning units.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-blue-900 bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                >
                  Talk to Our Team
                </Link>
                <Link
                  href="#products"
                  className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-6 py-3 text-sm font-semibold text-blue-900 transition hover:border-blue-400 hover:bg-blue-100 hover:text-blue-950"
                >
                  View Product Categories
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative pt-2 lg:-translate-y-14">
              <div className="rounded-[2rem] border border-blue-300/20 bg-blue-950 p-6 text-white shadow-2xl md:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-blue-300">
                      solution map
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold">
                      Hydrogen Product Structure
                    </h2>
                  </div>
                </div>
                <div className="mt-5 space-y-3.5">
                  {[
                    "Sensing layer and core hydrogen sensors",
                    "Portable and fixed leak detection devices",
                    "Online process analysis and dew point monitoring",
                    "Sample conditioning, drying, and alarm control",
                    "PEM hydrogen production applications",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-400/15">
                        <ShieldCheck className="h-5 w-5 text-blue-300" />
                      </span>
                      <p className="text-sm text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="products">
        <Container>
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-800">
              What We Do
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              We help customers use hydrogen in a greener, safer, and more
              efficient way.
            </h2>
            <p className="text-slate-600">
              We are a hydrogen application solutions company. We support clean
              and energy-saving hydrogen use with sensors, detectors,
              analyzers, and control systems, while helping protect safety and
              maintain hydrogen quality across the full use cycle.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {productCards.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[1.75rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-800">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="solutions">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] bg-blue-950 p-8 text-white shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-300">
                Solutions
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                We are more than a product supplier. We help customers build a
                full hydrogen safety and analysis system.
              </h2>
              <p className="mt-4 text-slate-300">
                We combine sensing, leak detection, process analysis, control,
                and sample conditioning into practical hydrogen solutions for
                real industrial sites.
              </p>
            </div>
            <div className="grid gap-4">
              {solutionPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-4 rounded-[1.5rem] border border-blue-100 bg-blue-50/85 p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-800 text-white">
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                  <p className="text-base leading-7 text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="industries">
        <Container>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-800">
                Industries
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Built for real hydrogen work in demanding industries.
              </h2>
            </div>
            <p className="max-w-xl text-slate-600">
              We support hydrogen production, refueling, storage, fuel cell,
              and power-related applications where stable performance and clear
              safety control matter.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industryCards.map((industry) => (
              <div
                key={industry}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-800 shadow-sm"
              >
                <Factory className="h-8 w-8 text-blue-800" />
                <p className="mt-8 text-lg font-semibold">{industry}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-800">
              Why Choose Us
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              Built on long-term manufacturing experience and hydrogen
              application know-how.
            </h2>
            <p className="text-slate-600">
              We combine product depth, industry understanding, and
              high-reliability project experience to help customers use
              hydrogen in a safer and more stable way.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {trustPoints.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[1.75rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur"
              >
                <Icon className="h-7 w-7 text-blue-800" />
                <h3 className="mt-4 text-lg font-semibold text-slate-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-5xl">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-800">
              Evidence and Standards
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              Built around hydrogen safety and engineering context
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-slate-600">
              Our hydrogen pages are organized around practical equipment use,
              but the operating context also follows widely referenced safety
              and technology guidance used by engineering teams, inspectors,
              and project owners.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {authoritySources.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.5rem] border border-blue-100 bg-blue-50/70 p-5 text-sm font-medium leading-7 text-slate-800 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  {source.title}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="contact" className="pb-16 md:pb-24">
        <Container>
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-8 py-10 text-white shadow-2xl md:px-12 md:py-14">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex rounded-full border border-blue-300/25 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-100">
                    Safe hydrogen use. Stable gas quality. Cleaner energy.
                  </div>
                </div>
                <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-300">
                  Contact
                </p>
                <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
                  Need a trusted hydrogen gas solutions partner?
                </h2>
                <p className="mt-4 max-w-2xl text-slate-200">
                  We help customers use hydrogen in a safer, greener, and more
                  efficient way with the right mix of sensors, detectors,
                  analyzers, and control systems.
                </p>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur">
                    <p className="text-sm font-semibold text-blue-200">
                      30 years
                    </p>
                    <p className="mt-1 text-sm text-slate-100">
                      of manufacturing experience
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur">
                    <p className="text-sm font-semibold text-blue-200">
                      Full life-cycle
                    </p>
                    <p className="mt-1 text-sm text-slate-100">
                      support from sensing to analysis
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur">
                    <p className="text-sm font-semibold text-blue-200">
                      High reliability
                    </p>
                    <p className="mt-1 text-sm text-slate-100">
                      for power and industrial applications
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-white/12 p-6 backdrop-blur lg:p-7">
                <p className="text-sm font-semibold text-blue-200">
                  How We Can Help
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-200">
                  We can help you present the right product mix for hydrogen
                  production, refueling, power, and other high-standard
                  projects.
                </p>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/8 p-4">
                  <p className="text-sm leading-7 text-slate-100">
                    We can help design practical hydrogen gas solutions for
                    testing, laboratory, and other custom application needs.
                  </p>
                </div>
                <div className="mt-7 flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-100 px-5 py-3 text-sm font-semibold text-blue-950 transition hover:bg-blue-200"
                  >
                    Send Inquiry
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-blue-300/35 bg-blue-400/10 px-5 py-3 text-sm font-semibold text-blue-50 transition hover:bg-blue-400/20"
                  >
                    Contact Our Team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
