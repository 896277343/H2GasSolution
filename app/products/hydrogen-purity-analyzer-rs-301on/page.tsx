import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RS-301ON Hydrogen Purity Analyzer",
  description:
    "Explore the RS-301ON hydrogen purity analyzer for online hydrogen purity monitoring in hydrogen-cooled generator systems.",
  alternates: {
    canonical: "/products/hydrogen-purity-analyzer-rs-301on",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/hydrogen-purity-analyzer-rs-301on"
      badge="Hydrogen Purity Analyzer"
      marker="Hydrogen Analysis Layer"
      title="RS-301ON Hydrogen Purity Analyzer"
      description="Fixed hydrogen purity analysis for hydrogen-cooled generator units with sampling, temperature compensation, and long-term stable monitoring."
      heroPoints={[
        "Wide measurement range",
        "Temperature-compensated sensing",
        "Explosion-proof sensing unit",
        "Automatic drainage support",
      ]}
      gallery={["/products/rs-301on/rs-301on-1.jpg", "/products/rs-301on/rs-301on-2.jpg"]}
      overview="The RS-301ON hydrogen purity analyzer is developed for the practical needs of hydrogen-cooled generator units. It uses a thermal conductivity principle to determine gas content, while a temperature-compensated thermal conductivity cell helps maintain stable and accurate measurement. The supporting hydrogen sampling system filters oil and moisture from the gas, helping protect the transmitter and enabling long-term, continuous, and accurate hydrogen purity monitoring."
      applications={[
        "Hydrogen-cooled generator units",
        "Hydrogen purity monitoring",
        "Gas replacement purity checks",
        "Power plant hydrogen systems",
        "Continuous fixed analysis",
        "Generator safety support",
      ]}
      problems={[
        "Provides long-term online hydrogen purity monitoring for generator hydrogen cooling systems",
        "Helps protect the transmitter by filtering oil and moisture from sampled hydrogen",
        "Supports safer operation during hydrogen purity decline or replacement conditions",
        "Improves reliability with temperature-compensated sensing, automatic drainage, and safety bypass support",
      ]}
      features={[
        "Uses thermal conductivity sensing with a temperature-compensated conductivity cell for stable measurement",
        "Introduces high-performance Honeywell sensing technology",
        "Includes a dedicated hydrogen sampling device for oil and moisture filtering",
        "Supports wide-range temperature compensation and an explosion-proof sensing unit",
        "Provides a precise sampling system for convenient on-site calibration",
        "Uses automatic drainage technology and a safety bypass function",
      ]}
      specs={[
        { label: "Product name", value: "RS-301ON hydrogen purity analyzer" },
        { label: "Product type", value: "Fixed hydrogen purity analyzer" },
        { label: "Measurement range", value: "CO2 in air: 0 to 100 %; CO2 in H2: 0 to 100 %; H2 in air: 90 to 100 %" },
        { label: "Accuracy", value: "Plus or minus 2% F.S" },
        { label: "Output range", value: "4 to 20 mA, factory setting, H2 in air 90 to 100 %" },
        { label: "Maximum load", value: "800 ohm" },
        { label: "Alarm relay", value: "Contact current 3 A" },
        { label: "Sample gas flow", value: "0.5 SCFH" },
        { label: "Sampling pressure", value: "Less than or equal to 0.1 MPa" },
        { label: "Input voltage", value: "AC 90 to 265 V, 50 Hz, power 35 W" },
        { label: "Explosion-proof rating", value: "Ex d IIC T6 Gb" },
        { label: "Dimensions", value: "800 mm x 400 mm x 1660 mm" },
        { label: "Weight", value: "130 kg" },
      ]}
      solutionText="The RS-301ON fits into a complete hydrogen monitoring solution as a fixed purity analyzer for generator hydrogen cooling systems. It can be combined with oxygen analyzers, dew point analyzers, hydrogen leak detectors, and control systems to provide a more complete hydrogen quality and safety picture."
      industries={[
        { title: "Power plants", text: "Designed for hydrogen-cooled generator units in power industry applications." },
        { title: "Generator hydrogen systems", text: "Supports continuous purity monitoring in generator cooling gas systems." },
        { title: "Gas replacement operations", text: "Useful for purity tracking during replacement stages involving hydrogen and carbon dioxide." },
        { title: "Fixed analyzer projects", text: "Suitable for sites requiring online purity data rather than portable spot checks." },
        { title: "High-standard safety monitoring", text: "Supports critical gas monitoring where purity stability matters for safe operation." },
        { title: "Integrated hydrogen quality systems", text: "Works well with other analyzers and detectors in generator hydrogen quality management." },
      ]}
      faqItems={[
        { question: "What is the RS-301ON used for?", answer: "It is used for online hydrogen purity monitoring in hydrogen-cooled generator systems." },
        { question: "Does the RS-301ON include sampling support?", answer: "Yes. It uses a hydrogen sampling system that helps remove oil and moisture from the sample gas." },
        { question: "What sensing principle does it use?", answer: "It uses a thermal conductivity sensing principle with temperature compensation." },
        { question: "Is it suitable for gas replacement monitoring?", answer: "Yes. It supports purity monitoring in hydrogen and carbon dioxide replacement conditions." },
        { question: "What explosion-proof level does it have?", answer: "It is rated Ex d IIC T6 Gb." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RS-301ON hydrogen purity analyzer and related hydrogen-cooled generator applications."
    />
  );
}
