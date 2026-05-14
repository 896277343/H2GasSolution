import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RA1630B Oxygen in Hydrogen Analyzer",
  description:
    "Explore the RA1630B oxygen in hydrogen analyzer for real-time oxygen monitoring in hydrogen-cooled generator applications.",
  alternates: {
    canonical: "/products/oxygen-in-hydrogen-analyzer-ra1630b",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/oxygen-in-hydrogen-analyzer-ra1630b"
      badge="Oxygen in Hydrogen Analyzer"
      marker="Hydrogen Analysis Layer"
      title="RA1630B Oxygen in Hydrogen Analyzer"
      description="Real-time oxygen-in-hydrogen analysis for hydrogen-cooled generator systems and power industry safety monitoring."
      heroPoints={[
        "High measurement accuracy",
        "Fast response",
        "Anti-interference performance",
        "Automatic drainage",
      ]}
      gallery={["/products/ra1630b/ra1630b-1.jpg"]}
      overview="The RA1630B oxygen in hydrogen analyzer is designed for real-time monitoring of oxygen content in generator hydrogen cooling systems. Since reduced hydrogen purity and increased oxygen content can create both efficiency loss and safety risk, the analyzer helps operators maintain safer and more economical operation. It provides accurate oxygen-in-hydrogen monitoring with an intrinsically safe explosion-proof sensing unit."
      applications={[
        "Hydrogen-cooled generators",
        "Power plant hydrogen systems",
        "Oxygen in hydrogen monitoring",
        "Generator safety monitoring",
        "Real-time fixed oxygen analysis",
        "Hydrogen purity support systems",
      ]}
      problems={[
        "Measures oxygen content in hydrogen where purity reduction can increase operational loss and safety risk",
        "Helps prevent unsafe gas conditions by giving continuous oxygen monitoring in hydrogen-cooled generator systems",
        "Supports better generator operation by identifying oxygen rise before it becomes more serious",
        "Improves reliability with fast response, anti-interference performance, and automatic drainage support",
      ]}
      features={[
        "Uses an intrinsically safe explosion-proof sensing unit",
        "Provides high measurement accuracy, strong anti-interference ability, and fast response",
        "Includes automatic drainage support",
        "Supports on-site calibration",
        "Uses sensor protection technology for better operating stability",
        "Designed specifically for real-time oxygen-in-hydrogen monitoring in generator hydrogen cooling applications",
      ]}
      specs={[
        { label: "Product name", value: "RA1630B oxygen in hydrogen analyzer" },
        { label: "Product type", value: "Fixed oxygen in hydrogen analyzer" },
        { label: "Range", value: "0 to 2 % O2" },
        { label: "Accuracy", value: "Plus or minus 0.03%" },
        { label: "Repeatability", value: "Plus or minus 0.01%" },
        { label: "Response time", value: "20 s" },
        { label: "Analog output", value: "4 to 20 mA, maximum load 800 ohm" },
        { label: "Working power", value: "24 VDC or 220 VAC" },
        { label: "Alarm output", value: "DC 24V 1A, two independently programmable alarm outputs" },
        { label: "Explosion-proof rating", value: "Ex ia IIC T4 Ga" },
      ]}
      solutionText="The RA1630B fits into a complete hydrogen quality and safety solution as a fixed oxygen-in-hydrogen analyzer. It works together with purity analyzers, dew point analyzers, hydrogen leak detectors, and alarm systems to help maintain safer hydrogen-cooled generator operation."
      industries={[
        { title: "Power plants", text: "Designed for hydrogen-cooled generator safety and hydrogen quality monitoring." },
        { title: "Generator hydrogen systems", text: "Suitable for continuous oxygen monitoring inside hydrogen cooling applications." },
        { title: "Hydrogen safety projects", text: "Useful where oxygen rise in hydrogen must be tracked in real time." },
        { title: "Online process monitoring", text: "Supports fixed analysis where continuous oxygen measurement is required." },
        { title: "High-reliability applications", text: "Designed for critical sites where gas quality directly affects safety." },
        { title: "Integrated analyzer systems", text: "Can be used alongside purity and dew point analyzers in generator hydrogen monitoring." },
      ]}
      faqItems={[
        { question: "What is the RA1630B used for?", answer: "It is used for real-time oxygen-in-hydrogen monitoring in hydrogen-cooled generator systems." },
        { question: "Why is oxygen in hydrogen monitoring important?", answer: "Because rising oxygen content can reduce hydrogen purity, increase loss, and create safety risks in hydrogen-cooled equipment." },
        { question: "Is the RA1630B a fixed analyzer?", answer: "Yes. It is a fixed online analyzer rather than a portable device." },
        { question: "Does it support alarm outputs?", answer: "Yes. It provides two independently programmable alarm outputs." },
        { question: "What explosion-proof level does it have?", answer: "Its sensing unit is rated Ex ia IIC T4 Ga." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RA1630B oxygen in hydrogen analyzer and related generator hydrogen safety applications."
    />
  );
}
