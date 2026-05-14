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
  title: "PEM Water Electrolysis Hydrogen Generation System",
  description:
    "Explore the PEM water electrolysis hydrogen generation system for high-purity hydrogen output, modular PEM hydrogen production, and scalable clean energy applications.",
  alternates: {
    canonical: "/products/pem-water-electrolysis-hydrogen-generation-system",
  },
};

const heroPoints = [
  "Hydrogen purity up to 99.999%",
  "PEM water electrolysis technology",
  "1.6 MPa or 3 MPa outlet pressure",
  "Modular hydrogen production from 0.5 to 200 Nm3/h",
];

const applications = [
  "Research and teaching hydrogen supply",
  "Industrial on-site hydrogen generation",
  "Renewable energy coupled hydrogen production",
  "Fuel cell grade hydrogen supply",
  "Low-carbon industrial parks",
  "Modular containerized hydrogen projects",
];

const problems = [
  "Provides on-site hydrogen generation where users need high-purity hydrogen without depending on bottled gas logistics",
  "Helps renewable energy projects handle fluctuating power input with fast system start-stop and load response",
  "Improves hydrogen quality control through integrated purification, deoxygenation, and dehumidification support",
  "Reduces project complexity with modular design for easier transport, expansion, and maintenance",
];

const features = [
  "Uses PEM pure water electrolysis technology for efficient and clean hydrogen generation",
  "Includes power supply, pure water, control, electrolysis, cooling, purification, and main system modules",
  "Uses TSA purification together with oxygen and moisture removal to support high hydrogen purity output",
  "Supports fast start and stop behavior and good adaptation to changing renewable power conditions",
  "Uses modular and compact design for scalable installations from small research units to large containerized systems",
  "Supports green hydrogen production with no harmful emissions during the electrolysis process",
];

const overviewSpecs = [
  { label: "Technology", value: "PEM water electrolysis hydrogen generation" },
  { label: "Hydrogen output purity", value: "99.999%, with hydrogen purification" },
  { label: "Outlet pressure", value: "1.6 MPa or 3 MPa, 16 bar or 30 bar" },
  { label: "Operating range", value: "10 to 100%" },
  { label: "DC power consumption", value: "4.5 kWh/Nm3" },
  { label: "Capacity range", value: "0.5 to 200 Nm3/h" },
];

const variantSections = [
  {
    title: "Research and Teaching Models",
    description:
      "Compact PEM hydrogen generation packages for laboratory, research, and teaching use.",
    specs: [
      { label: "Model", value: "RHP-H-0.5, RHP-H-1, RHP-H-2" },
      {
        label: "Hydrogen production capacity",
        value: "0.5 Nm3/h, 1 Nm3/h, 2 Nm3/h, or about 8, 16, and 33 L/min",
      },
      { label: "Outlet pressure", value: "1.6 MPa or 3 MPa, 16 bar or 30 bar" },
      { label: "Hydrogen purity", value: "99.999%, with hydrogen purification" },
      { label: "Operating range", value: "10 to 100%" },
      { label: "DC power consumption", value: "4.5 kWh/Nm3" },
      { label: "PEM system dimensions", value: "1200 mm x 800 mm x 1800 mm, L x W x H" },
      { label: "Hydrogen control system dimensions", value: "800 mm x 600 mm x 1800 mm, L x W x H" },
    ],
  },
  {
    title: "Industrial Site Models",
    description:
      "Mid-scale PEM systems for industrial sites that need local hydrogen production and stable high-purity output.",
    specs: [
      { label: "Model", value: "RHP-H-5, RHP-H-10" },
      { label: "Hydrogen production capacity", value: "5 Nm3/h, 10 Nm3/h" },
      { label: "Outlet pressure", value: "1.6 MPa or 3 MPa, 16 bar or 30 bar" },
      { label: "Hydrogen purity", value: "99.999%, with hydrogen purification" },
      { label: "Operating range", value: "10 to 100%" },
      { label: "DC power consumption", value: "4.5 kWh/Nm3" },
      { label: "Cabinet dimensions", value: "2400 mm x 1800 mm x 2000 mm, L x W x H" },
    ],
  },
  {
    title: "Large Low-Carbon Park Models",
    description:
      "Large PEM hydrogen systems for industrial parks and larger clean energy infrastructure projects.",
    specs: [
      { label: "Hydrogen production capacity", value: "100 Nm3/h, 200 Nm3/h" },
      { label: "Outlet pressure", value: "1.6 MPa or 3 MPa, 16 bar or 30 bar" },
      { label: "Hydrogen purity", value: "99.999%, with hydrogen purification" },
      { label: "Operating range", value: "10 to 100%" },
      { label: "DC power consumption", value: "4.5 kWh/Nm3" },
      { label: "PEM system dimensions", value: "40-foot standard container, 12000 mm x 2400 mm x 2600 mm, L x W x H" },
      { label: "Hydrogen control system dimensions", value: "20-foot standard container, 6000 mm x 2400 mm x 2600 mm, L x W x H" },
    ],
  },
];

const industries = [
  { title: "Green hydrogen projects", text: "Suitable for clean hydrogen generation projects that pair PEM technology with renewable electricity." },
  { title: "Fuel cell hydrogen supply", text: "Provides high-purity hydrogen output suitable for fuel cell related uses and hydrogen quality sensitive applications." },
  { title: "Industrial plants", text: "Supports on-site hydrogen generation for users that need local production and reduced gas delivery dependence." },
  { title: "Research and education", text: "Useful for compact hydrogen generation systems in teaching, testing, and research environments." },
  { title: "Containerized energy projects", text: "Fits modular container-based deployments for larger integrated hydrogen infrastructure work." },
  { title: "Low-carbon industrial parks", text: "Supports scalable hydrogen production in larger decarbonization and clean energy demonstration projects." },
];

const faqItems = [
  { question: "What is this PEM system used for?", answer: "It is used for producing high-purity hydrogen from pure water through PEM electrolysis in research, industrial, and clean energy applications." },
  { question: "What hydrogen purity can it provide?", answer: "The stated hydrogen purity is 99.999% when hydrogen purification is included." },
  { question: "What output capacities are available?", answer: "The product information covers capacities from 0.5 Nm3/h up to 200 Nm3/h depending on the selected model." },
  { question: "Can it work with renewable energy?", answer: "Yes. The product description specifically highlights fast response and good adaptation to variable renewable energy inputs such as wind and solar." },
  { question: "Is the system modular?", answer: "Yes. The design is modular, which helps with scaling, maintenance, transport, and project expansion." },
];

const gallery = [
  "/products/pem-water-electrolysis/pem-water-electrolysis-1.jpg",
  "/products/pem-water-electrolysis/pem-water-electrolysis-2.jpg",
];

export default function PemWaterElectrolysisPage() {
  const path = "/products/pem-water-electrolysis-hydrogen-generation-system";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "PEM Water Electrolysis Hydrogen Generation System", path },
  ];
  const schemas = [
    buildWebPageSchema({
      title: "PEM Water Electrolysis Hydrogen Generation System",
      description:
        "Explore the PEM water electrolysis hydrogen generation system for high-purity hydrogen output, modular PEM hydrogen production, and scalable clean energy applications.",
      path,
      breadcrumbItems,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
    buildFaqSchema(faqItems),
    buildProductSchema({
      name: "PEM Water Electrolysis Hydrogen Generation System",
      description:
        "Modular PEM hydrogen production for high-purity hydrogen output, fast renewable energy response, and scalable on-site clean hydrogen applications.",
      path,
      images: gallery,
      category: "PEM Hydrogen Production System",
      specs: overviewSpecs,
      keywords: ["PEM hydrogen production", "Hydrogen process handling"],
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
                <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800">PEM Hydrogen Production System</span>
                <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">Hydrogen Process Handling</span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">PEM Water Electrolysis Hydrogen Generation System</h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-600">
                  Modular PEM hydrogen production for high-purity hydrogen output, fast renewable energy response, and scalable on-site clean hydrogen applications.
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
              <ProductGallery images={gallery} alt="PEM water electrolysis hydrogen generation system" />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Overview</h2><p className="mt-4 text-base leading-8 text-slate-700">This PEM water electrolysis hydrogen generation system is an independently developed clean hydrogen production package that combines power supply, pure water treatment, control, electrolysis, cooling, purification, and main process modules. It uses TSA purification together with oxygen and moisture removal to help meet high hydrogen purity and humidity control requirements. The result is a scalable green hydrogen solution for users that need local, high-purity hydrogen output with flexible project sizing.</p></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Key Applications</h2><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{applications.map((item) => (<div key={item} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"><p className="text-base font-semibold text-slate-950">{item}</p></div>))}</div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Problems It Solves</h2><div className="grid gap-5 md:grid-cols-2">{problems.map((item) => (<div key={item} className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"><div className="flex items-start gap-3"><ShieldCheck className="mt-1 h-5 w-5 text-sky-700" /><p className="text-sm leading-7 text-slate-700">{item}</p></div></div>))}</div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Key Features</h2><div className="grid gap-5 md:grid-cols-2">{features.map((item) => (<div key={item} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-start gap-3"><Wrench className="mt-1 h-5 w-5 text-sky-700" /><p className="text-sm leading-7 text-slate-700">{item}</p></div></div>))}</div></div></Container></Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Core Technical Specifications</h2><div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"><div className="grid md:grid-cols-2">{overviewSpecs.map((item) => (<div key={item.label} className="border-b border-slate-200 px-5 py-4 last:border-b-0"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p><p className="mt-2 text-sm leading-7 text-slate-800">{item.value}</p></div>))}</div></div></div></Container></Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-5"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Available Configurations</h2><div className="grid gap-5">{variantSections.map((section) => (<div key={section.title} className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6"><h3 className="text-2xl font-semibold text-slate-950">{section.title}</h3><p className="mt-3 text-sm leading-7 text-slate-700">{section.description}</p><div className="mt-5 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm"><div className="grid md:grid-cols-2">{section.specs.map((item) => (<div key={`${section.title}-${item.label}`} className="border-b border-slate-200 px-5 py-4 last:border-b-0"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p><p className="mt-2 text-sm leading-7 text-slate-800">{item.value}</p></div>))}</div></div></div>))}</div></div></Container></Section>

      <Section className="py-3 md:py-4"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 md:p-8"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">How It Fits Into a Complete Solution</h2><p className="mt-4 max-w-4xl text-base leading-8 text-slate-700">This PEM system fits into a wider hydrogen solution as the hydrogen generation core. It can work together with hydrogen drying and purification units, process monitoring systems, leak detection and alarm equipment, storage packages, and downstream hydrogen use applications.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/hydrogen-solutions" className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Hydrogen Solutions</Link><Link href="/industries" className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Industry Applications</Link><Link href="/contact" className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-400 hover:bg-sky-100">Contact Us</Link></div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-5xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">Industries</h2><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{industries.map((item) => (<div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-semibold text-slate-950">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p></div>))}</div></div></Container></Section>

      <Section className="py-2 md:py-3"><Container className="max-w-4xl px-6 py-0 sm:px-8 sm:py-0"><div className="space-y-4"><h2 className="text-3xl font-semibold tracking-tight text-slate-950">FAQ</h2><div className="space-y-4">{faqItems.map((item) => (<div key={item.question} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-lg font-semibold text-slate-950">{item.question}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.answer}</p></div>))}</div></div></Container></Section>

      <SendMessageSection
        leftTitle="Tell Us Your Hydrogen Production Project"
        leftText="Contact us for capacity selection, system configuration, hydrogen purity requirements, and project matching for PEM hydrogen generation applications."
        reasonsTitle="Why Contact Our Team"
      />
    </main>
  );
}
