import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RS301ON Online Hydrogen Purity Analyzer",
  description:
    "Explore the RS301ON online hydrogen purity analyzer for fixed hydrogen purity monitoring in industrial hydrogen systems.",
  alternates: {
    canonical: "/products/online-hydrogen-purity-analyzer-rs301on",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/online-hydrogen-purity-analyzer-rs301on"
      badge="Online Hydrogen Purity Analyzer"
      marker="Hydrogen Analysis Layer"
      title="RS301ON Online Hydrogen Purity Analyzer"
      description="Fixed online hydrogen purity analysis for hydrogen quality monitoring and continuous industrial hydrogen process support."
      heroPoints={[
        "Online hydrogen purity monitoring",
        "Fixed analyzer format",
        "Continuous gas quality support",
        "Hydrogen process application ready",
      ]}
      gallery={["/products/rs301on/rs301on-1.jpg", "/products/rs301on/rs301on-2.jpg", "/products/rs301on/rs301on-3.jpg"]}
      overview="The RS301ON online hydrogen purity analyzer is designed for fixed online hydrogen purity monitoring. Based on the model name and product configuration, it is suited for continuous hydrogen purity measurement in industrial hydrogen systems where stable online data is needed. It fits hydrogen quality control, generator hydrogen systems, and other fixed gas analysis applications that need more than periodic manual checks."
      applications={[
        "Hydrogen purity monitoring",
        "Online gas quality analysis",
        "Hydrogen-cooled systems",
        "Industrial hydrogen process support",
        "Fixed analyzer installations",
        "Continuous purity control",
      ]}
      problems={[
        "Provides continuous hydrogen purity data where fixed online monitoring is preferred over portable spot measurement",
        "Helps users observe hydrogen quality changes that may affect system efficiency and safety",
        "Supports fixed hydrogen quality control in operating industrial systems",
        "Improves visibility of purity trends in hydrogen process environments",
      ]}
      features={[
        "Designed as an online fixed hydrogen purity analyzer",
        "Suitable for continuous purity observation in industrial hydrogen systems",
        "Useful for applications where stable hydrogen quality information is needed over time",
        "Can be integrated into broader hydrogen analysis and process monitoring systems",
        "Provides a fixed analyzer format for continuous operation",
        "Detailed technical specifications can be provided on request",
      ]}
      specs={[
        { label: "Product name", value: "RS301ON online hydrogen purity analyzer" },
        { label: "Product type", value: "Fixed online hydrogen purity analyzer" },
        { label: "Measured parameter", value: "Hydrogen purity" },
        { label: "Typical use", value: "Continuous fixed hydrogen purity monitoring in industrial systems" },
        { label: "Installation format", value: "Online fixed analyzer" },
        { label: "Measurement range", value: "Available on request" },
        { label: "Accuracy", value: "Available on request" },
        { label: "Outputs", value: "Available on request" },
        { label: "Power supply", value: "Available on request" },
        { label: "Explosion-proof rating", value: "Available on request" },
      ]}
      solutionText="The RS301ON fits into a complete hydrogen analysis solution as a fixed online purity analyzer. It can work together with oxygen analyzers, dew point meters, leak detectors, and control systems to help users manage hydrogen quality more effectively."
      industries={[
        { title: "Power industry", text: "Suitable for fixed hydrogen purity monitoring in generator and related hydrogen systems." },
        { title: "Hydrogen quality control", text: "Useful for applications that need continuous online hydrogen purity observation." },
        { title: "Industrial hydrogen systems", text: "Supports fixed analyzer projects where stable purity data is required." },
        { title: "Continuous gas analysis", text: "Designed for long-term online purity monitoring rather than portable measurement." },
        { title: "Integrated analyzer systems", text: "Can be combined with oxygen and dew point analyzers in broader hydrogen quality solutions." },
        { title: "High-standard fixed monitoring", text: "Useful where online process visibility is an important part of hydrogen safety and quality management." },
      ]}
      faqItems={[
        { question: "What is the RS301ON used for?", answer: "It is used for fixed online hydrogen purity monitoring." },
        { question: "Is the RS301ON a portable analyzer?", answer: "No. It is designed as an online fixed analyzer." },
        { question: "What does it measure?", answer: "It measures hydrogen purity in fixed industrial hydrogen systems." },
        { question: "Can it be integrated into a larger monitoring system?", answer: "Yes. It can be used with other analyzers, detectors, and control systems." },
        { question: "Are detailed specifications available?", answer: "Yes. Full model-specific technical specifications can be provided on request." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RS301ON online hydrogen purity analyzer and related fixed hydrogen quality monitoring applications."
    />
  );
}
