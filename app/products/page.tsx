import { Container, Section } from "@/components/craft";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Hydrogen Products",
  description:
    "Browse hydrogen sensors, portable and fixed leak detection, hydrogen analyzers, and hydrogen process control products.",
  alternates: {
    canonical: "/products",
  },
};

type ProductItem = {
  name: string;
  href: string;
  summary: string;
  image: string;
};

type ProductGroup = {
  title: string;
  description: string;
  items: ProductItem[];
};

const productGroups: ProductGroup[] = [
  {
    title: "Sensors",
    description:
      "Hydrogen sensing products for purity, concentration, embedded monitoring, and OEM integration.",
    items: [
      {
        name: "TCM101-H2 Hydrogen Purity Sensor",
        href: "/products/hydrogen-purity-sensor-tcm101-h2",
        summary: "Thermal conductivity hydrogen purity sensing for process monitoring.",
        image: "/products/tcm101-h2/tcm101-h2-1.jpg",
      },
      {
        name: "TCM200 Micro Hydrogen Concentration Detector",
        href: "/products/micro-hydrogen-concentration-detector-tcm200",
        summary: "Compact hydrogen concentration detection for embedded equipment.",
        image: "/products/tcm200/tcm200-1.jpg",
      },
      {
        name: "PDM300 Industrial Hydrogen Concentration Sensor",
        href: "/products/industrial-hydrogen-concentration-sensor-pdm300",
        summary: "Industrial online hydrogen concentration sensing for harsh environments.",
        image: "/products/pdm300/pdm300-1.jpg",
      },
      {
        name: "FC-H2 Fuel Cell Hydrogen Sensor",
        href: "/products/fuel-cell-hydrogen-sensor-fc-h2",
        summary: "Low-concentration hydrogen sensing for fuel cell and compact safety modules.",
        image: "/products/fc-h2/fc-h2-1.jpg",
      },
    ],
  },
  {
    title: "Portable Leak Detection",
    description:
      "Portable hydrogen leak inspection instruments for maintenance, service, and mobile safety checks.",
    items: [
      {
        name: "NA-1 Portable Hydrogen Leak Detector",
        href: "/products/portable-hydrogen-leak-detector-na-1",
        summary: "Portable dual-range hydrogen leak detection for field inspection workflows.",
        image: "/products/na-1/na-1-1.jpg",
      },
      {
        name: "NA-8 Portable Hydrogen Leak Detector",
        href: "/products/portable-hydrogen-leak-detector-na-8",
        summary: "High-position portable hydrogen leak detection with extendable probe support.",
        image: "/products/na-8/na-8-1.jpg",
      },
    ],
  },
  {
    title: "Fixed Leak Detection",
    description:
      "Fixed hydrogen leak monitoring products for continuous area protection and online alarm support.",
    items: [
      {
        name: "NA1000MS Fixed Hydrogen Leak Monitoring System",
        href: "/products/fixed-hydrogen-leak-monitoring-system-na1000ms",
        summary: "Fixed hydrogen leak monitoring for continuous online safety coverage.",
        image: "/products/na1000ms/na1000ms-1.jpg",
      },
      {
        name: "NA1000JA Online Hydrogen Leak Monitoring System",
        href: "/products/online-hydrogen-leak-monitoring-system-na1000ja",
        summary: "Online hydrogen leakage monitoring for generator inner cooling water tank applications.",
        image: "/products/na1000ja/na1000ja-1.jpg",
      },
    ],
  },
  {
    title: "Portable Analysis",
    description:
      "Portable hydrogen analysis equipment for testing, field measurement, and mobile inspection use.",
    items: [
      {
        name: "RA601H-II Portable Hydrogen Analyzer",
        href: "/products/portable-hydrogen-analyzer-ra601h-ii",
        summary: "Portable hydrogen analysis for field testing and mobile process checks.",
        image: "/products/ra601h-ii/ra601h-ii-1.jpg",
      },
    ],
  },
  {
    title: "Fixed Analysis",
    description:
      "Online and fixed hydrogen analysis products for purity, dew point, oxygen, and process gas monitoring.",
    items: [
      {
        name: "7866+7872D Hydrogen Purity Analyzer",
        href: "/products/hydrogen-purity-analyzer-7866-7872d",
        summary: "Fixed hydrogen purity analysis for process and quality monitoring.",
        image: "/products/7866-7872d/7866-7872d-1.jpg",
      },
      {
        name: "RA1630B Oxygen in Hydrogen Analyzer",
        href: "/products/oxygen-in-hydrogen-analyzer-ra1630b",
        summary: "Oxygen in hydrogen analysis for process quality and safety control.",
        image: "/products/ra1630b/ra1630b-1.jpg",
      },
      {
        name: "RA1630 Online Oxygen in Hydrogen Analyzer",
        href: "/products/online-oxygen-in-hydrogen-analyzer-ra1630",
        summary: "Online oxygen in hydrogen monitoring for continuous industrial use.",
        image: "/products/ra1630/ra1630-1.jpg",
      },
      {
        name: "RA242J Online Precision Dew Point Meter",
        href: "/products/online-precision-dew-point-meter-ra242j",
        summary: "Online dew point measurement for hydrogen moisture control.",
        image: "/products/ra242j/ra242j-1.jpg",
      },
      {
        name: "RS-301ON Hydrogen Purity Analyzer",
        href: "/products/hydrogen-purity-analyzer-rs-301on",
        summary: "Hydrogen purity analysis for fixed industrial monitoring points.",
        image: "/products/rs-301on/rs-301on-1.jpg",
      },
      {
        name: "RS301ON-III Hydrogen Quality Analyzer",
        href: "/products/hydrogen-quality-analyzer-rs301on-iii",
        summary: "Hydrogen quality analysis for process and application control.",
        image: "/products/rs301on-iii/rs301on-iii-1.jpg",
      },
      {
        name: "RS301ON Online Hydrogen Purity Analyzer",
        href: "/products/online-hydrogen-purity-analyzer-rs301on",
        summary: "Online hydrogen purity monitoring for continuous process use.",
        image: "/products/rs301on/rs301on-1.jpg",
      },
    ],
  },
  {
    title: "Hydrogen Process Control",
    description:
      "Hydrogen handling, purification, drying, generation, storage, and integrated system products.",
    items: [
      {
        name: "JCQK Integrated Hydrogen Control Unit",
        href: "/products/integrated-hydrogen-control-unit-jcqk",
        summary: "Integrated hydrogen process control for generator-related hydrogen handling.",
        image: "/products/jcqk/jcqk-1.jpg",
      },
      {
        name: "RH-AQG-III Hydrogen Dryer",
        href: "/products/hydrogen-dryer-rh-aqg-iii",
        summary: "Hydrogen drying support for process gas moisture control.",
        image: "/products/rh-aqg-iii/rh-aqg-iii-1.jpg",
      },
      {
        name: "RLHJ68-1 Hydrogen Purification Compensation Unit",
        href: "/products/hydrogen-purification-compensation-unit-rlhj68-1",
        summary: "Hydrogen purification and compensation support for stable gas quality.",
        image: "/products/rlhj68-1/rlhj68-1-1.jpg",
      },
      {
        name: "RLHJ68 Hydrogen Purification Unit",
        href: "/products/hydrogen-purification-unit-rlhj68",
        summary: "Hydrogen purification for cleaner downstream process use.",
        image: "/products/rlhj68/rlhj68-1.jpg",
      },
      {
        name: "PEM Water Electrolysis Hydrogen Generation System",
        href: "/products/pem-water-electrolysis-hydrogen-generation-system",
        summary: "Modular PEM hydrogen generation for on-site clean hydrogen supply.",
        image: "/products/pem-water-electrolysis/pem-water-electrolysis-1.jpg",
      },
      {
        name: "H2PEM-B Hydrogen Electric Coupled Energy Storage System",
        href: "/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b",
        summary: "Integrated hydrogen production, storage, and fuel cell energy storage system.",
        image: "/products/h2pem-b/h2pem-b-1.jpg",
      },
    ],
  },
];

export default function ProductsPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);
  const collectionSchema = buildCollectionPageSchema({
    title: "Hydrogen Products",
    description:
      "Browse hydrogen sensors, portable and fixed leak detection, hydrogen analyzers, and hydrogen process control products.",
    path: "/products",
    breadcrumbItems,
    itemListElement: productGroups
      .flatMap((group) => group.items)
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(item.href),
        name: item.name,
      })),
  });

  return (
    <main>
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />
      <Section className="overflow-hidden pb-6 pt-10 md:pb-8 md:pt-14">
        <Container className="max-w-6xl">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex rounded-full border border-blue-300 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900">
                Hydrogen Product Directory
              </span>
              <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                Sensors to Process Control
              </span>
            </div>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                  Hydrogen Products
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Explore our hydrogen product portfolio across sensors,
                  portable and fixed leak detection, portable and fixed
                  analysis, and hydrogen process control systems.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-blue-100 bg-blue-50/70 p-6 shadow-sm">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Sensors",
                    "Portable Leak Detection",
                    "Fixed Leak Detection",
                    "Portable Analysis",
                    "Fixed Analysis",
                    "Hydrogen Process Control",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-[1.25rem] border border-white/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 text-blue-800" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pb-12 pt-2 md:pb-16 md:pt-3">
        <Container className="max-w-6xl px-6 py-0 sm:px-8 sm:py-0">
          <div className="grid gap-6">
            {productGroups.map((group) => (
              <section
                key={group.title}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                      {group.title}
                    </h2>
                    <p className="max-w-3xl text-base leading-8 text-slate-600">
                      {group.description}
                    </p>
                  </div>
                  <div className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900">
                    {group.items.length} products
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50/60 transition hover:border-blue-300 hover:bg-blue-50"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-white">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-4 transition duration-300 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-lg font-semibold text-slate-950 transition group-hover:text-blue-900">
                            {item.name}
                          </h3>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-blue-800 transition group-hover:translate-x-1" />
                        </div>
                        <p className="mt-3 text-sm leading-7 text-slate-600">
                          {item.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
