import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RA1630 Online Oxygen in Hydrogen Analyzer",
  description:
    "Explore the RA1630 online oxygen in hydrogen analyzer for fixed oxygen-in-hydrogen monitoring in industrial hydrogen systems.",
  alternates: {
    canonical: "/products/online-oxygen-in-hydrogen-analyzer-ra1630",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/online-oxygen-in-hydrogen-analyzer-ra1630"
      badge="Online Oxygen in Hydrogen Analyzer"
      marker="Hydrogen Analysis Layer"
      title="RA1630 Online Oxygen in Hydrogen Analyzer"
      description="Fixed online oxygen-in-hydrogen analysis for hydrogen quality monitoring and safer industrial hydrogen operation."
      heroPoints={[
        "Online oxygen in hydrogen monitoring",
        "Fixed industrial analyzer format",
        "Hydrogen quality support",
        "Continuous process visibility",
      ]}
      gallery={["/products/ra1630/ra1630-1.jpg", "/products/ra1630/ra1630-2.jpg", "/products/ra1630/ra1630-3.jpg"]}
      overview="The RA1630 online oxygen in hydrogen analyzer is designed for fixed industrial monitoring of oxygen content in hydrogen. Based on the model name and product format, it is suited for applications where users need continuous oxygen-in-hydrogen analysis rather than portable spot measurement. It fits hydrogen quality management and process safety tasks in hydrogen handling and hydrogen-cooled equipment systems."
      applications={[
        "Hydrogen quality monitoring",
        "Power industry hydrogen systems",
        "Hydrogen-cooled equipment",
        "Continuous oxygen in hydrogen analysis",
        "Fixed analyzer systems",
        "Process safety monitoring",
      ]}
      problems={[
        "Provides continuous oxygen-in-hydrogen analysis where portable checks are not enough",
        "Helps operators monitor hydrogen quality conditions that may affect performance and safety",
        "Supports fixed-point gas analysis inside broader hydrogen monitoring systems",
        "Improves visibility of oxygen changes in hydrogen process environments",
      ]}
      features={[
        "Designed as an online fixed analyzer for oxygen-in-hydrogen monitoring",
        "Suitable for continuous operation in industrial hydrogen systems",
        "Can be integrated into hydrogen quality and safety control frameworks",
        "Supports applications that need more detailed gas analysis than simple leak detection",
        "Useful for process points where oxygen content in hydrogen must be tracked over time",
        "Detailed configuration and exact technical parameters are available on request",
      ]}
      specs={[
        { label: "Product name", value: "RA1630 online oxygen in hydrogen analyzer" },
        { label: "Product type", value: "Fixed online oxygen in hydrogen analyzer" },
        { label: "Measured parameter", value: "Oxygen content in hydrogen" },
        { label: "Typical use", value: "Continuous oxygen-in-hydrogen analysis in fixed hydrogen systems" },
        { label: "Installation format", value: "Online fixed analyzer" },
        { label: "Detailed range", value: "Available on request" },
        { label: "Accuracy", value: "Available on request" },
        { label: "Outputs", value: "Available on request" },
        { label: "Power supply", value: "Available on request" },
        { label: "Explosion-proof rating", value: "Available on request" },
      ]}
      solutionText="The RA1630 fits into a complete hydrogen analysis solution as a fixed oxygen-in-hydrogen analyzer. It can be paired with purity analyzers, dew point analyzers, leak detectors, and control systems to help users understand hydrogen quality in a more complete way."
      industries={[
        { title: "Power industry", text: "Suitable for hydrogen quality monitoring in power-related hydrogen systems." },
        { title: "Hydrogen-cooled equipment", text: "Useful where oxygen content in hydrogen affects safe and efficient operation." },
        { title: "Fixed analyzer projects", text: "Designed for continuous online gas analysis rather than portable spot measurement." },
        { title: "Hydrogen process monitoring", text: "Supports hydrogen quality checks in fixed operating systems." },
        { title: "Industrial hydrogen applications", text: "Useful where oxygen in hydrogen must be monitored as part of a broader safety solution." },
        { title: "Integrated gas quality systems", text: "Can be combined with other analyzers and detectors in hydrogen quality frameworks." },
      ]}
      faqItems={[
        { question: "What is the RA1630 used for?", answer: "It is used for fixed online analysis of oxygen content in hydrogen." },
        { question: "Is the RA1630 a portable analyzer?", answer: "No. It is designed as an online fixed analyzer." },
        { question: "What does it measure?", answer: "It measures oxygen in hydrogen for hydrogen quality and process safety applications." },
        { question: "Can it be integrated with other analyzers?", answer: "Yes. It fits well with purity analyzers, dew point analyzers, and fixed monitoring systems." },
        { question: "Are full specifications available?", answer: "Detailed model-specific technical parameters can be provided on request." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RA1630 online oxygen in hydrogen analyzer and related hydrogen quality monitoring applications."
    />
  );
}
