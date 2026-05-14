import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "7866+7872D Hydrogen Purity Analyzer",
  description:
    "Explore the 7866+7872D hydrogen purity analyzer for generator hydrogen purity monitoring and gas replacement purity measurement in power plant applications.",
  alternates: {
    canonical: "/products/hydrogen-purity-analyzer-7866-7872d",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/hydrogen-purity-analyzer-7866-7872d"
      badge="Hydrogen Purity Analyzer"
      marker="Hydrogen Analysis Layer"
      title="7866+7872D Hydrogen Purity Analyzer"
      description="Online hydrogen purity analysis for generator hydrogen cooling systems and gas replacement monitoring in power plant applications."
      heroPoints={[
        "Wide measurement range",
        "Temperature compensation",
        "Explosion-proof sensing unit",
        "Automatic drainage",
      ]}
      gallery={["/products/7866-7872d/7866-7872d-1.jpg"]}
      overview="The 7866+7872D hydrogen purity analyzer combines the analyzer and sampling system into one solution for monitoring generator hydrogen purity and gas replacement purity. It uses a reliable Honeywell thermal conductivity sensor to provide sensitive and accurate analysis of two-component gas mixtures. The system is widely used in power plants where stable hydrogen purity monitoring is required for generator safety and performance."
      applications={[
        "Hydrogen-cooled generators",
        "Generator gas replacement monitoring",
        "Power plant hydrogen systems",
        "Hydrogen purity monitoring",
        "Carbon dioxide replacement stages",
        "Online power industry analysis",
      ]}
      problems={[
        "Measures hydrogen purity in generator cooling systems where stable online monitoring is needed",
        "Helps operators track gas purity during hydrogen and carbon dioxide replacement stages",
        "Supports safer operation by giving continuous purity information instead of relying on manual checks",
        "Reduces maintenance burden with automatic drainage and a sampling system designed for field calibration",
      ]}
      features={[
        "Uses a reliable Honeywell thermal conductivity sensor for two-component gas analysis",
        "Designed specifically for generator hydrogen purity and gas replacement monitoring in power plants",
        "Includes wide-range temperature compensation and an explosion-proof sensing unit",
        "Provides a precise sampling system that is convenient for on-site calibration",
        "Uses automatic drainage technology and a safety bypass function",
        "Widely adopted as a specified supporting product for generator manufacturers",
      ]}
      specs={[
        { label: "Product name", value: "7866+7872D hydrogen purity analyzer" },
        { label: "Product type", value: "Online hydrogen purity analyzer with sampling system" },
        { label: "Measurement range", value: "0 to 100 % CO2 in air; 0 to 100 % H2 in CO2; 75 to 100 % H2 in air" },
        { label: "Accuracy", value: "Plus or minus 2% F.S under standard conditions for two mixed gases" },
        { label: "Response time for H2", value: "63%: 13 s; 90%: 23 s" },
        { label: "Response time for CO2", value: "63%: 24 s; 90%: 45 s" },
        { label: "Output range", value: "4 to 20 mA, factory setting, 75 to 100 % H2 in air" },
        { label: "Maximum load", value: "800 ohm" },
        { label: "Sample gas flow", value: "0.5 SCFH" },
        { label: "Explosion-proof rating", value: "Ex d IIC T6" },
        { label: "Dimensions", value: "800 mm x 400 mm x 1660 mm" },
        { label: "Weight", value: "131 kg" },
      ]}
      solutionText="The 7866+7872D fits into a complete hydrogen solution as a fixed online purity analyzer for generator hydrogen cooling systems. It works well with hydrogen leak detectors, oxygen analyzers, dew point analyzers, and control systems to provide a fuller picture of hydrogen quality and generator safety."
      industries={[
        { title: "Power plants", text: "Designed for generator hydrogen cooling systems in power industry applications." },
        { title: "Generator manufacturers", text: "Used as a specified supporting product for generator-related hydrogen monitoring." },
        { title: "Gas replacement operations", text: "Supports purity verification during hydrogen and carbon dioxide switching stages." },
        { title: "Hydrogen cooling systems", text: "Provides online purity analysis for safe hydrogen cooling operation." },
        { title: "Industrial energy projects", text: "Useful where fixed hydrogen purity monitoring is part of high-standard operating requirements." },
        { title: "Continuous process monitoring", text: "Suitable for applications that need steady online purity data and sampling support." },
      ]}
      faqItems={[
        { question: "What is the 7866+7872D used for?", answer: "It is used for generator hydrogen purity monitoring and gas replacement purity monitoring in power plant hydrogen systems." },
        { question: "What sensing principle does it use?", answer: "It uses a thermal conductivity sensing principle with a Honeywell sensor." },
        { question: "Can it monitor gas replacement stages?", answer: "Yes. It is designed to monitor purity during hydrogen and carbon dioxide replacement processes." },
        { question: "Is this a portable analyzer?", answer: "No. It is a fixed online analyzer with a dedicated sampling system." },
        { question: "Does it include sampling support?", answer: "Yes. It includes a precise sampling system with automatic drainage and safety bypass support." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the 7866+7872D hydrogen purity analyzer and related generator hydrogen purity applications."
    />
  );
}
