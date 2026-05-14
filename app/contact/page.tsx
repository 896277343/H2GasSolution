import { Container, Section } from "@/components/craft";
import { JsonLd } from "@/components/seo/json-ld";
import { SendMessageSection } from "@/components/contact/send-message-section";
import type { Metadata } from "next";
import Link from "next/link";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Us for SF6 and Hydrogen Gas Solutions",
  description:
    "Contact us for SF6 gas solutions, hydrogen gas detection, analyzers, sensors, and industrial monitoring support.",
  alternates: {
    canonical: "/contact",
  },
};

const helpItems = [
  "Product selection for SF6 and hydrogen applications",
  "Technical support for gas detection and monitoring",
  "Recommendations for analyzers and sensors",
  "Solution matching for substations, battery rooms, electrolyzers, and process plants",
  "OEM or distributor inquiries",
  "Quotation and lead time requests",
];

const trustItems = [
  "Experience in industrial gas detection applications",
  "Support for SF6 and hydrogen projects",
  "Product recommendations based on application needs",
  "Fast response for technical and sales inquiries",
];

const faqItems = [
  {
    question: "How quickly will you reply?",
    answer:
      "We aim to respond to most inquiries within 24 hours on business days.",
  },
  {
    question: "Can you recommend the right product for my application?",
    answer:
      "Yes. Share your application, gas type, detection range, and operating environment, and our team can suggest a suitable solution.",
  },
  {
    question: "Do you support international customers?",
    answer:
      "Yes. We support global inquiries for industrial gas detection and monitoring applications.",
  },
  {
    question: "Can I request OEM or distributor cooperation?",
    answer:
      "Yes. You can mention OEM, private label, or distribution needs in your message.",
  },
];

export default function ContactPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);
  const faqSchema = buildFaqSchema(faqItems);
  const pageSchema = buildWebPageSchema({
    title: "Contact Us for SF6 and Hydrogen Gas Solutions",
    description:
      "Contact us for hydrogen gas detection, analyzers, sensors, industrial monitoring support, OEM discussions, and quotation requests.",
    path: "/contact",
    type: "ContactPage",
    breadcrumbItems,
    about: [
      { "@type": "Thing", name: "Hydrogen gas solutions" },
      { "@type": "Thing", name: "Industrial gas detection support" },
    ],
  });

  return (
    <main>
      <JsonLd data={[pageSchema, breadcrumbSchema, faqSchema]} />
      <Section className="pb-2 pt-10 md:pb-3 md:pt-14">
        <Container className="max-w-5xl">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-blue-300 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900">
              Contact
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Contact Us
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-600">
              Talk to us about SF6 gas solutions, hydrogen monitoring, gas
              detection, analyzers, and industrial safety applications.
            </p>
            <div className="pt-1">
              <Link
                href="#inquiry-form"
                className="inline-flex items-center justify-center rounded-full border border-blue-800 bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
              >
                Send Inquiry
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <SendMessageSection
        anchorId="inquiry-form"
        leftTitle="Contact Information"
        leftText="Talk to us about hydrogen gas solutions, hydrogen monitoring, gas detection, analyzers, sensors, and industrial safety applications."
        reasonsTitle="Why Contact H2 Gas Solution"
      />

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              How We Can Help
            </h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {helpItems.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-5xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Why Contact Our Team
            </h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {trustItems.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-blue-100 bg-blue-50/70 p-5"
                >
                  <p className="text-sm font-medium leading-7 text-slate-800">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6">
        <Container className="max-w-4xl">
          <div className="space-y-6">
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

    </main>
  );
}
