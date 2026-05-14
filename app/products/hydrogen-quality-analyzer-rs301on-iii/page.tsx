import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RS301ON-III Hydrogen Quality Analyzer",
  description:
    "Explore the RS301ON-III hydrogen quality analyzer for integrated online monitoring of hydrogen purity, humidity, oxygen content, and residual hydrogen.",
  alternates: {
    canonical: "/products/hydrogen-quality-analyzer-rs301on-iii",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/hydrogen-quality-analyzer-rs301on-iii"
      badge="Hydrogen Quality Analyzer"
      marker="Hydrogen Analysis Layer"
      title="RS301ON-III Hydrogen Quality Analyzer"
      description="Integrated online hydrogen quality analysis for purity, humidity, oxygen content, and residual hydrogen monitoring in generator hydrogen systems."
      heroPoints={[
        "Integrated explosion-proof design",
        "Purity, humidity, oxygen, and residual hydrogen",
        "Oil filtration support",
        "Online alarm and 4 to 20 mA output",
      ]}
      gallery={["/products/rs301on-iii/rs301on-iii-1.jpg", "/products/rs301on-iii/rs301on-iii-2.jpg"]}
      overview="The RS301ON-III hydrogen quality analyzer uses imported high-accuracy transmitters to monitor the overall quality of hydrogen in generator hydrogen cooling systems. It integrates hydrogen purity, humidity, oxygen content, and residual hydrogen monitoring into one online device. The analyzer also provides alarm outputs and 4 to 20 mA remote signal transmission, helping users build a more complete and reliable hydrogen quality management system."
      applications={[
        "Hydrogen-cooled generator units",
        "Hydrogen purity monitoring",
        "Humidity and dew point monitoring",
        "Oxygen content monitoring",
        "Residual hydrogen monitoring",
        "Integrated online gas quality systems",
      ]}
      problems={[
        "Combines multiple hydrogen quality parameters into one online analyzer instead of using separate devices",
        "Helps improve data reliability by monitoring purity in pressurized dual-hydrogen conditions",
        "Reduces sensor oil contamination risk with an added oil filtration device",
        "Supports safer maintenance and inspection work through residual hydrogen monitoring",
      ]}
      features={[
        "Uses an integrated explosion-proof design for both electrical sections and sensing units",
        "Supports human-machine interaction through explosion-proof treated buttons",
        "Includes an oil filtration device to protect the sensing unit from oil contamination",
        "Monitors hydrogen purity, humidity, and oxygen in pressurized conditions to reduce hydrogen waste from venting measurement",
        "Supports residual hydrogen monitoring to improve maintenance safety",
        "Can be installed as an independent explosion-proof unit or together with a sampling rack",
      ]}
      specs={[
        { label: "Product name", value: "RS301ON-III hydrogen quality analyzer" },
        { label: "Product type", value: "Integrated online hydrogen quality analyzer" },
        { label: "Purity principle", value: "Micro thermal conductivity" },
        { label: "Purity range", value: "H2/Air 90 to 100 %; CO2/H2 0 to 100 %; CO2/Air 0 to 100 %" },
        { label: "Purity error", value: "Plus or minus 2% F.S" },
        { label: "Purity explosion-proof", value: "Ex d IIB + H2 T5 Gb" },
        { label: "Humidity principle", value: "Resistive-capacitive" },
        { label: "Humidity range", value: "-80 to 20 °C" },
        { label: "Humidity error", value: "Plus or minus 2 °C" },
        { label: "Humidity explosion-proof", value: "Ex d IIB + H2 T5 Gb" },
        { label: "Oxygen principle", value: "Electrochemical" },
        { label: "Oxygen range", value: "0 to 25 %" },
        { label: "Oxygen error", value: "Plus or minus 1% F.S" },
        { label: "Oxygen explosion-proof", value: "Ex d IIB + H2 T5 Gb" },
        { label: "Residual hydrogen principle", value: "Catalytic combustion" },
        { label: "Residual hydrogen range", value: "0 to 4 %Vol" },
        { label: "Residual hydrogen error", value: "Plus or minus 1% F.S" },
        { label: "Residual hydrogen explosion-proof", value: "Ex d IIC T6 Gb" },
      ]}
      solutionText="The RS301ON-III fits into a complete hydrogen quality solution as a high-integration online analyzer. It reduces the need for separate purity, humidity, oxygen, and residual hydrogen instruments, while still working well with leak detectors, alarm controllers, and broader hydrogen safety systems."
      industries={[
        { title: "Power plants", text: "Designed for generator hydrogen cooling systems that need integrated hydrogen quality monitoring." },
        { title: "Hydrogen quality management", text: "Suitable for applications that require multiple hydrogen quality parameters in one device." },
        { title: "Maintenance safety", text: "Supports safer maintenance with residual hydrogen monitoring functions." },
        { title: "Pressurized measurement applications", text: "Useful where in-pressure purity and humidity monitoring helps reduce hydrogen waste." },
        { title: "Explosion-proof analyzer projects", text: "Suitable for fixed applications that need integrated explosion-proof gas quality analysis." },
        { title: "High-reliability generator systems", text: "Helps provide more complete gas condition data for safer generator operation." },
      ]}
      faqItems={[
        { question: "What is the RS301ON-III used for?", answer: "It is used for integrated online monitoring of hydrogen purity, humidity, oxygen content, and residual hydrogen." },
        { question: "What makes the RS301ON-III different from a simple purity analyzer?", answer: "It combines multiple hydrogen quality parameters into one integrated online device instead of monitoring purity alone." },
        { question: "Does it support residual hydrogen monitoring?", answer: "Yes. It includes residual hydrogen monitoring to support safer maintenance work." },
        { question: "Is it explosion-proof?", answer: "Yes. It uses integrated explosion-proof design across its gas quality measurement functions." },
        { question: "Can it reduce hydrogen waste during measurement?", answer: "Yes. It supports in-pressure purity and humidity measurement to reduce hydrogen waste caused by venting measurement." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RS301ON-III hydrogen quality analyzer and integrated hydrogen quality monitoring applications."
    />
  );
}
