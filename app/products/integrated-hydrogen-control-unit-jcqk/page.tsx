import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "JCQK Integrated Hydrogen Control Unit",
  description:
    "Explore the JCQK integrated hydrogen control unit for generator hydrogen replacement, filling, replenishment, discharge, and online parameter monitoring.",
  alternates: {
    canonical: "/products/integrated-hydrogen-control-unit-jcqk",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/integrated-hydrogen-control-unit-jcqk"
      badge="Integrated Hydrogen Control Unit"
      marker="Hydrogen Process Control"
      title="JCQK Integrated Hydrogen Control Unit"
      description="Integrated process control for generator hydrogen replacement, hydrogen filling, replenishment, discharge, and online hydrogen parameter monitoring."
      heroPoints={[
        "Integrated hydrogen process control",
        "Gas replacement support",
        "Online parameter monitoring",
        "DCS-ready signal output",
      ]}
      gallery={["/products/jcqk/jcqk-1.jpg", "/products/jcqk/jcqk-2.jpg", "/products/jcqk/jcqk-3.jpg", "/products/jcqk/jcqk-4.jpg"]}
      overview="The JCQK integrated hydrogen control unit is designed to manage the conversion and control of generator hydrogen replacement, hydrogen filling, hydrogen replenishment, and hydrogen discharge processes. It keeps internal hydrogen pressure within the rated operating range while providing online monitoring of generator hydrogen parameters. By integrating process valves, pressure regulation, flow monitoring, safety components, and multiple hydrogen analyzers into one cabinet, it simplifies installation, use, and maintenance while helping protect generator operating safety."
      applications={[
        "Generator gas replacement",
        "Hydrogen filling systems",
        "Automatic hydrogen replenishment",
        "Hydrogen discharge control",
        "Online hydrogen parameter monitoring",
        "Power plant hydrogen process control",
      ]}
      problems={[
        "Controls multiple generator hydrogen processes in one integrated system instead of using separate manual devices",
        "Helps maintain generator hydrogen pressure within the rated operating range during normal operation",
        "Supports single-operator gas replacement work with integrated monitoring and control functions",
        "Improves safety through online monitoring of hydrogen pressure, purity, humidity, oxygen in hydrogen, and leak-related parameters",
      ]}
      features={[
        "Supports automatic hydrogen replenishment during normal generator operation and records both accumulated and instantaneous replenishment volume",
        "Uses two pressure regulating valves to meet safe and continuous hydrogen replenishment requirements",
        "Provides real-time monitoring of internal hydrogen pressure, hydrogen purity, and hydrogen source pressure with DCS transmission and alarms",
        "Supports single-person operation during generator gas replacement work",
        "Monitors carbon dioxide and hydrogen purity during gas replacement, and oxygen purity during normal generator operation",
        "Includes a safety valve at the hydrogen source connection to automatically vent excess source pressure to the plant hydrogen discharge line",
      ]}
      specs={[
        { label: "Product name", value: "JCQK integrated hydrogen control unit" },
        { label: "Product type", value: "Integrated hydrogen process control and monitoring unit" },
        { label: "Design pressure", value: "1.0 MPa" },
        { label: "Inlet pressure", value: "0.6 to 1 MPa" },
        { label: "Outlet pressure", value: "0.3 to 0.6 MPa" },
        { label: "Power supply", value: "220 VAC" },
        { label: "Signal output", value: "4 to 20 mA and switching signals" },
        { label: "Weight", value: "600 kg" },
      ]}
      solutionText="The JCQK fits into a complete generator hydrogen process solution as a central control and monitoring unit. It works together with hydrogen purity analyzers, oxygen analyzers, dew point analyzers, leak detectors, and safety controls to manage the full hydrogen operating workflow from replacement and filling to pressure maintenance and online monitoring."
      industries={[
        { title: "Power plants", text: "Designed for generator hydrogen process control in power industry applications." },
        { title: "Hydrogen-cooled generators", text: "Supports replacement, filling, replenishment, and discharge processes in hydrogen-cooled units." },
        { title: "Integrated process control projects", text: "Suitable for applications that need one cabinet-based hydrogen control and monitoring solution." },
        { title: "DCS-connected systems", text: "Useful where online monitoring data and alarms must be shared with plant control systems." },
        { title: "High-standard safety operations", text: "Supports safer hydrogen handling with integrated pressure, purity, and gas process supervision." },
        { title: "Generator maintenance and operation", text: "Helps simplify hydrogen-related operation and changeover work in generator systems." },
      ]}
      faqItems={[
        { question: "What is the JCQK used for?", answer: "It is used for integrated control of generator hydrogen replacement, filling, replenishment, discharge, and online parameter monitoring." },
        { question: "Can the JCQK support automatic hydrogen replenishment?", answer: "Yes. It supports automatic hydrogen replenishment during normal generator operation." },
        { question: "Does it connect to DCS?", answer: "Yes. It can send monitoring data and alarm information to DCS." },
        { question: "What parameters can it help monitor?", answer: "It supports monitoring of hydrogen pressure, hydrogen purity, humidity, oxygen in hydrogen, and related hydrogen process parameters." },
        { question: "Is it designed for power plant generator applications?", answer: "Yes. It is designed for generator hydrogen process control and safety in power plant applications." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the JCQK integrated hydrogen control unit and related generator hydrogen process control applications."
    />
  );
}
