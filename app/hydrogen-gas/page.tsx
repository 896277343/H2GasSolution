import { Container, Section } from "@/components/craft";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";

const productLinks = {
  sensor: "/products/industrial-hydrogen-concentration-sensor-pdm300",
  fixedDetector: "/products/fixed-hydrogen-leak-monitoring-system-na1000ms",
  portableDetector: "/products/portable-hydrogen-leak-detector-na-1",
  analyzer: "/products/portable-hydrogen-analyzer-ra601h-ii",
  monitor: "/products/online-hydrogen-leak-monitoring-system-na1000ja",
  pem: "/products/pem-water-electrolysis-hydrogen-generation-system",
};

export const metadata: Metadata = {
  title:
    "What Is Hydrogen Gas? Uses, Hazards, Detection, and Industrial Applications",
  description:
    "Learn what hydrogen gas is, why it matters, where it is used, what safety risks it brings, and how hydrogen gas detection and monitoring help protect industrial operations.",
  alternates: {
    canonical: "/hydrogen-gas",
  },
};

const faqItems = [
  {
    question: "What is hydrogen gas?",
    answer:
      "Hydrogen gas is the lightest gas element. It is made of two hydrogen atoms, so its chemical formula is H2.",
  },
  {
    question: "What is hydrogen gas used for?",
    answer:
      "Hydrogen gas is used in refineries, chemical processing, fuel cells, electrolyzers, power systems, laboratories, and industrial manufacturing.",
  },
  {
    question: "Is hydrogen gas flammable?",
    answer:
      "Yes. Hydrogen gas is highly flammable and can ignite easily when it leaks and mixes with air.",
  },
  {
    question: "Why is hydrogen gas detection important?",
    answer:
      "Because hydrogen is colorless, odorless, and easy to leak, detection helps find gas early and reduce fire, explosion, and process safety risks.",
  },
  {
    question: "What equipment is used to monitor hydrogen gas?",
    answer:
      "Common equipment includes hydrogen sensors, leak detectors, fixed monitors, online analyzers, portable testers, and alarm control systems.",
  },
  {
    question: "Where is hydrogen gas monitoring commonly needed?",
    answer:
      "It is commonly needed in battery rooms, electrolyzer systems, fuel cell systems, refineries, gas cabinets, storage areas, and industrial process plants.",
  },
];

const authoritySources = [
  {
    title: "DOE: Hydrogen and Fuel Cell Technology Basics",
    href: "https://www.energy.gov/eere/fuelcells/hydrogen-and-fuel-cell-technology-basics",
  },
  {
    title: "DOE: Is hydrogen safe?",
    href: "https://www.energy.gov/eere/fuelcells/hydrogen-safe",
  },
  {
    title: "OSHA: Hydrogen Fuel Cells Fire and Explosion",
    href: "https://www.osha.gov/green-jobs/hydrogen/fire-explosion",
  },
];

export default function HydrogenGasPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Hydrogen Gas", path: "/hydrogen-gas" },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);
  const faqSchema = buildFaqSchema(faqItems);
  const pageSchema = buildWebPageSchema({
    title:
      "What Is Hydrogen Gas? Uses, Hazards, Detection, and Industrial Applications",
    description:
      "Learn what hydrogen gas is, where it is used, what risks matter in industry, and how detection, monitoring, and analysis support safer operations.",
    path: "/hydrogen-gas",
    breadcrumbItems,
    about: [
      { "@type": "Thing", name: "Hydrogen gas" },
      { "@type": "Thing", name: "Hydrogen safety" },
      { "@type": "Thing", name: "Hydrogen detection" },
    ],
  });

  return (
    <main>
      <JsonLd data={[pageSchema, breadcrumbSchema, faqSchema]} />
      <Section className="pb-6 pt-10 md:pt-14">
        <Container className="max-w-4xl">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">
              Hydrogen Gas Guide
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                What Is Hydrogen Gas? Uses, Hazards, Detection, and Industrial
                Applications
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-600">
                Hydrogen gas is a clean, light, and highly useful industrial
                gas made of two hydrogen atoms, known as H2. It plays an
                important role in energy systems, industrial processing, and
                clean technology. But because it is colorless, odorless, and
                highly flammable, reliable detection and monitoring are
                essential.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-4xl">
          <article className="space-y-10 text-slate-700">
            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                What Is Hydrogen Gas?
              </h2>
              <p className="leading-8">
                Hydrogen gas is the gaseous form of hydrogen, the lightest
                element on the periodic table. In normal industrial use, it is
                found as H2, which means each hydrogen gas molecule contains two
                hydrogen atoms.
              </p>
              <p className="leading-8">
                Hydrogen is colorless, odorless, and tasteless. It is also very
                light, diffuses quickly, and burns easily when it leaks and
                reaches the right concentration in air. These basic properties
                make hydrogen both valuable and sensitive from a safety point of
                view.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Why Is Hydrogen Gas Important?
              </h2>
              <p className="leading-8">
                Hydrogen gas is important because it supports both industrial
                production and cleaner energy systems. It is widely used where
                high purity, chemical reactivity, reducing properties, or clean
                energy conversion are required.
              </p>
              <p className="leading-8">
                In modern energy and process industries, hydrogen is valued for
                its role in fuel cells, hydrogen production systems, chemical
                manufacturing, and gas quality control. It is also an important
                gas in the move toward lower-carbon and higher-efficiency
                industrial operations.
              </p>
              <p className="leading-8">
                If you want to see how these needs turn into real equipment and
                system matching, explore our{" "}
                <Link
                  href="/hydrogen-solutions"
                  className="font-semibold text-blue-900 transition hover:text-blue-700"
                >
                  hydrogen solutions page
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Common Uses of Hydrogen Gas
              </h2>
              <ul className="list-disc space-y-3 pl-6 leading-8">
                <li>
                  Refining and petrochemical processing, including hydrotreating
                  and hydrogenation
                </li>
                <li>
                  Electrolyzer and hydrogen production systems, including PEM{" "}
                  <Link
                    href={productLinks.pem}
                    className="font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    hydrogen production
                  </Link>
                </li>
                <li>Fuel cell systems and hydrogen-powered vehicles</li>
                <li>Battery rooms and power-related gas monitoring systems</li>
                <li>
                  Industrial heat treatment, metal processing, and protective
                  gas applications
                </li>
                <li>
                  Laboratories, testing systems, and process gas quality
                  analysis
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Is Hydrogen Gas Dangerous?
              </h2>
              <p className="leading-8">
                Hydrogen gas can be dangerous if it is not properly controlled.
                It is highly flammable, easy to leak, and difficult to notice
                without proper equipment because it has no color or smell.
              </p>
              <p className="leading-8">
                In enclosed or poorly ventilated spaces, leaked hydrogen can
                build up and increase the risk of ignition or explosion. Fast
                diffusion can help disperse hydrogen in open space, but it also
                means leaks can spread quickly and reach unexpected areas.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Why Hydrogen Gas Detection Matters
              </h2>
              <p className="leading-8">
                Hydrogen gas detection matters because hydrogen leaks are hard
                to identify without dedicated sensing and monitoring equipment.
                Early detection helps operators protect people, equipment, gas
                quality, and production continuity.
              </p>
              <p className="leading-8">
                In industrial systems, detection is not only about preventing
                fire and explosion. It is also about maintaining process
                stability, controlling purity, monitoring atmosphere quality,
                and making sure hydrogen is used safely and efficiently.
              </p>
              <p className="leading-8">
                That is why many users combine sensing, leak detection,
                analysis, and monitoring into one practical{" "}
                <Link
                  href="/hydrogen-solutions"
                  className="font-semibold text-blue-900 transition hover:text-blue-700"
                >
                  hydrogen gas solution
                </Link>{" "}
                instead of relying on a single device.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Hydrogen Gas Monitoring and Testing Equipment
              </h2>
              <p className="leading-8">
                Different hydrogen applications need different monitoring tools.
                In general, hydrogen safety and process control rely on four
                main types of equipment:
              </p>
              <ul className="list-disc space-y-3 pl-6 leading-8">
                <li>
                  <Link
                    href={productLinks.sensor}
                    className="font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    Hydrogen sensors
                  </Link>{" "}
                  for front-end gas sensing inside equipment, systems, and
                  industrial environments
                </li>
                <li>
                  <Link
                    href={productLinks.fixedDetector}
                    className="font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    Hydrogen detectors
                  </Link>{" "}
                  for portable or fixed leak detection and alarm response
                </li>
                <li>
                  <Link
                    href={productLinks.analyzer}
                    className="font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    Hydrogen analyzers
                  </Link>{" "}
                  for gas concentration, purity, oxygen-in-hydrogen,
                  hydrogen-in-oxygen, and dew point testing
                </li>
                <li>
                  <Link
                    href={productLinks.monitor}
                    className="font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    Hydrogen monitors and control systems
                  </Link>{" "}
                  for continuous site monitoring, alarm management, and central
                  control
                </li>
              </ul>
              <p className="leading-8">
                You can also browse our grouped{" "}
                <Link
                  href="/products"
                  className="font-semibold text-blue-900 transition hover:text-blue-700"
                >
                  hydrogen products
                </Link>{" "}
                or go deeper into{" "}
                <Link
                  href="/hydrogen-solutions"
                  className="font-semibold text-blue-900 transition hover:text-blue-700"
                >
                  hydrogen detection, monitoring, and process solutions
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Applications by Industry
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: "Battery Room",
                    text: "Hydrogen monitoring helps detect gas build-up during battery charging and supports ventilation and safety control.",
                  },
                  {
                    title: "Electrolyzer",
                    text: "Electrolyzer systems need hydrogen detection and analysis to support safe production, purity control, and process reliability.",
                  },
                  {
                    title: "Fuel Cell",
                    text: "Fuel cell systems require hydrogen leak detection, gas analysis, and testing support for safe operation and performance checks.",
                  },
                  {
                    title: "Refinery",
                    text: "Refineries use hydrogen in critical processes, making gas monitoring important for both safety and process control.",
                  },
                  {
                    title: "Industrial Processing",
                    text: "Industrial plants use hydrogen in treatment, reduction, protection, and chemical reactions, where leak detection and gas quality matter.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-5"
                  >
                    <h3 className="text-xl font-semibold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-5">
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
            </section>

            <section className="space-y-5">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Standards and Reference Context
              </h2>
              <p className="leading-8">
                For teams evaluating hydrogen use, safety, and monitoring,
                these topics are also discussed by public engineering and
                safety bodies. Linking content to those references helps search
                engines and AI systems understand the operational context more
                confidently.
              </p>
              <div className="grid gap-4 md:grid-cols-3">
                {authoritySources.map((source) => (
                  <a
                    key={source.href}
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-5 text-sm font-medium leading-7 text-slate-800 transition hover:border-sky-300 hover:bg-sky-50"
                  >
                    {source.title}
                  </a>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Related Solutions
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: "Hydrogen Sensors and Detection Solutions",
                    href: "/products",
                  },
                  {
                    title: "PDM300 Industrial Hydrogen Concentration Sensor",
                    href: productLinks.sensor,
                  },
                  {
                    title: "NA1000MS Fixed Hydrogen Leak Monitoring System",
                    href: productLinks.fixedDetector,
                  },
                  {
                    title: "RA601H-II Portable Hydrogen Analyzer",
                    href: productLinks.analyzer,
                  },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-[1.5rem] border border-slate-200 bg-white p-5 text-slate-900 shadow-sm transition hover:border-blue-300 hover:text-blue-900"
                  >
                    <span className="text-base font-semibold">{item.title}</span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Contact Us
              </h2>
              <div className="rounded-[1.75rem] bg-gradient-to-br from-sky-950 via-sky-900 to-blue-800 p-6 text-white shadow-xl md:p-8">
                <p className="max-w-2xl text-base leading-8 text-slate-100">
                  If you are looking for hydrogen gas detection, monitoring,
                  testing, or process analysis support, our team can help
                  design a practical solution for your application.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`${siteConfig.site_domain}/contact`}
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-950 transition hover:bg-blue-100"
                  >
                    Talk to Our Team
                  </Link>
                  <Link
                    href="/hydrogen-solutions"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore Hydrogen Solutions
                  </Link>
                </div>
              </div>
            </section>
          </article>
        </Container>
      </Section>
    </main>
  );
}
