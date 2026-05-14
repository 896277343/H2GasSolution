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
  title: "H2PEM-B Hydrogen Electric Coupled Energy Storage System",
  description:
    "Explore the H2PEM-B hydrogen electric coupled energy storage system for integrated hydrogen production, storage, fuel cell power generation, and long-cycle clean energy storage.",
  alternates: {
    canonical: "/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b",
  },
};

const heroPoints = [
  "Integrated hydrogen production, storage, and power generation",
  "Hydrogen purity 99.999%",
  "Long-cycle seasonal energy storage",
  "Remote control and intelligent safety monitoring",
];

const applications = [
  "Renewable energy storage projects",
  "Hydrogen-electric microgrids",
  "Low-carbon parks",
  "Remote energy supply systems",
  "Integrated hydrogen demonstration projects",
  "Containerized clean energy infrastructure",
];

const problems = [
  "Helps renewable energy projects store excess electricity over longer periods using hydrogen as the energy carrier",
  "Provides an integrated system for hydrogen production, storage, and fuel cell generation instead of isolated equipment packages",
  "Improves operating safety with built-in hydrogen detection, fire protection, smoke alarm, and ventilation related risk controls",
  "Reduces on-site management pressure with remote control, smart monitoring, and support for longer unattended operation",
];

const features = [
  "Integrates PEM hydrogen generation, hydrogen storage, fuel cell power generation, and microgrid load support into one system",
  "Uses a containerized design with high integration and reduced footprint for cleaner project deployment",
  "Supports long-cycle and cross-season energy storage with hydrogen as the storage medium",
  "Supports solid-state hydrogen storage at 3 MPa or high-pressure gas storage at 35 MPa or 70 MPa depending on project configuration",
  "Includes smart fire and gas safety systems such as flame detection, hydrogen alarm, smoke alarm, and ventilation related protection",
  "Supports remote control and intelligent monitoring to reduce maintenance cost and enable longer unattended operation",
];

const specs = [
  { label: "System name", value: "H2PEM-B hydrogen electric coupled energy storage system" },
  { label: "Hydrogen purity", value: "99.999%" },
  { label: "Hydrogen production output pressure", value: "Less than 3 MPa, adjustable from 0 to 100%" },
  { label: "Water consumption for hydrogen production", value: "11 L water per kilogram of hydrogen" },
  { label: "Source water", value: "Tap water" },
  { label: "Hydrogen production power supply", value: "AC380V" },
  { label: "Hydrogen production power consumption", value: "Less than 4.5 kWh/Nm3" },
  { label: "Hydrogen storage pressure", value: "Solid-state storage 3 MPa, or high-pressure gas storage 35 MPa or 70 MPa" },
  { label: "Fuel cell generation power", value: "15 kWh per kilogram of hydrogen, configurable by customer requirement" },
  { label: "Heating efficiency", value: "Heat-only efficiency 40 to 50%, total efficiency 80 to 90%" },
  { label: "Hot water temperature", value: "45 to 70 C" },
  { label: "Pipe material", value: "316L" },
  { label: "Protection rating", value: "IP54" },
  { label: "Container size", value: "20-foot, about 6.1 m, or 40-foot, about 12.2 m" },
];

const safetyPoints = [
  "Integrated flame detection, hydrogen gas alarm, smoke alarm, and ventilation-related safety devices",
  "Complete intelligent fire safety and risk warning system built into the containerized platform",
  "Manufactured with nuclear-grade process control emphasis for pipeline safety and leak prevention",
  "Supports remote monitoring and intelligent diagnostics for safer long-term operation",
];

const industries = [
  { title: "Renewable energy parks", text: "Suitable for wind and solar coupled hydrogen storage and power balancing applications." },
  { title: "Microgrids", text: "Supports hydrogen-based power storage and fuel cell power return in integrated microgrid systems." },
  { title: "Low-carbon industrial parks", text: "Useful for long-cycle storage and multi-energy coordination in decarbonization projects." },
  { title: "Remote energy supply", text: "Supports autonomous or semi-autonomous clean energy storage and release where stable supply is needed." },
  { title: "Hydrogen demonstration projects", text: "Fits integrated pilot and showcase projects for hydrogen storage and clean energy use." },
  { title: "Containerized infrastructure", text: "Designed for modular transport, shorter deployment cycles, and compact project land use." },
];

const faqItems = [
  { question: "What does the H2PEM-B system include?", answer: "It combines PEM hydrogen generation, hydrogen storage, fuel cell power generation, and microgrid load support in one integrated platform." },
  { question: "What kind of energy storage role does it serve?", answer: "It is designed for long-cycle and cross-season hydrogen energy storage, especially where renewable electricity needs to be stored and later used." },
  { question: "What safety systems are included?", answer: "The product description highlights flame detection, hydrogen alarm, smoke alarm, ventilation support, and intelligent fire safety monitoring." },
  { question: "What hydrogen purity does it provide?", answer: "The stated hydrogen purity is 99.999%." },
  { question: "Can the system be customized?", answer: "Yes. Several configuration items, including output power and storage arrangement, are described as depending on customer requirements." },
];

const gallery = [
  "/products/h2pem-b/h2pem-b-1.jpg",
  "/products/h2pem-b/h2pem-b-2.jpg",
  "/products/h2pem-b/h2pem-b-4.jpg",
  "/products/h2pem-b/h2pem-b-5.jpg",
];

export default function H2PemBPage() {
  const path = "/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "H2PEM-B Hydrogen Electric Coupled Energy Storage System", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "H2PEM-B Hydrogen Electric Coupled Energy Storage System",
      description:
        "Explore the H2PEM-B hydrogen electric coupled energy storage system for integrated hydrogen production, storage, fuel cell power generation, and long-cycle clean energy storage.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "H2PEM-B Hydrogen Electric Coupled Energy Storage System",
      description:
        "Integrated hydrogen production, storage, and fuel cell power generation for long-cycle clean energy storage and containerized renewable energy applications.",
      path,
      images: gallery,
      category: "Hydrogen Energy Storage System",
      specs,
      keywords: ["Hydrogen energy storage system", "Integrated hydrogen application"],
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
                <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">Hydrogen Energy Storage System</span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">Integrated Hydrogen Application</span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">H2PEM-B Hydrogen Electric Coupled Energy Storage System</h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Integrated hydrogen production, storage, and fuel cell power generation for long-cycle clean energy storage and containerized renewable energy applications.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {heroPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3 rounded-[1.25rem] border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-sky-700" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-sky-400 bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700">Request Quote</Link>
                <Link href="/pdf/h2gassolution.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-sky-200 bg-sky-50 px-6 py-3 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Download Datasheet</Link>
              </div>
            </div>
            <div className="lg:pl-1">
              <ProductGallery images={gallery} alt="H2PEM-B hydrogen electric coupled energy storage system" />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Overview</h2><p className="mt-4 text-base leading-8 text-slate-700">The H2PEM-B is an integrated green energy platform that combines PEM water electrolysis hydrogen production, hydrogen storage, fuel cell power generation, and microgrid load support into one containerized system. It is designed around the idea of multi-energy input such as wind and solar, hydrogen storage, environmental safety monitoring, intelligent operation and maintenance, and park-level energy use. This gives users a more complete hydrogen-based energy storage solution instead of separate standalone devices.</p></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Key Applications</h2><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{applications.map((item) => (<div key={item} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"><p className="text-base font-semibold text-slate-950">{item}</p></div>))}</div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Problems It Solves</h2><div className="grid gap-5 md:grid-cols-2">{problems.map((item) => (<div key={item} className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"><div className="flex items-start gap-3"><ShieldCheck className="mt-1 h-5 w-5 text-sky-700" /><p className="text-sm leading-7 text-slate-700">{item}</p></div></div>))}</div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Key Features</h2><div className="grid gap-5 md:grid-cols-2">{features.map((item) => (<div key={item} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-start gap-3"><Wrench className="mt-1 h-5 w-5 text-sky-700" /><p className="text-sm leading-7 text-slate-700">{item}</p></div></div>))}</div></div></Container></Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Technical Specifications</h2><div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"><div className="grid md:grid-cols-2">{specs.map((item) => (<div key={item.label} className="border-b border-slate-200 px-5 py-4 last:border-b-0"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p><p className="mt-2 text-sm leading-7 text-slate-800">{item.value}</p></div>))}</div></div></div></Container></Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Safety and Reliability Highlights</h2><div className="grid gap-5 md:grid-cols-2">{safetyPoints.map((item) => (<div key={item} className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"><p className="text-sm leading-7 text-slate-700">{item}</p></div>))}</div></div></Container></Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">How It Fits Into a Complete Solution</h2><p className="mt-4 max-w-4xl text-base leading-8 text-slate-700">The H2PEM-B is not just a single hydrogen device. It acts as an integrated system-level solution that combines hydrogen production, storage, conversion back to electricity, and safety monitoring in one platform. It can also be paired with upstream renewable power inputs and downstream project-specific energy management needs.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/hydrogen-solutions" className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Hydrogen Solutions</Link><Link href="/industries" className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Industry Applications</Link><Link href="/contact" className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Contact Us</Link></div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Industries</h2><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{industries.map((item) => (<div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-semibold text-slate-950">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></div>))}</div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-4xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">FAQ</h2><div className="space-y-4">{faqItems.map((item) => (<div key={item.question} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-lg font-semibold text-slate-950">{item.question}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.answer}</p></div>))}</div></div></Container></Section>

      <SendMessageSection
        leftTitle="Tell Us About Your Energy Storage Project"
        leftText="Contact us for integrated hydrogen storage project planning, hydrogen production and storage configuration, safety design, and fuel cell output matching."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
