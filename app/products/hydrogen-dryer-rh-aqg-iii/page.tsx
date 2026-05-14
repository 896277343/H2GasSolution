import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RH-AQG-III Hydrogen Dryer",
  description:
    "Explore the RH-AQG-III hydrogen dryer for hydrogen drying, humidity control, purification, and generator hydrogen system process support.",
  alternates: {
    canonical: "/products/hydrogen-dryer-rh-aqg-iii",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/hydrogen-dryer-rh-aqg-iii"
      badge="Hydrogen Dryer"
      marker="Hydrogen Process Control"
      title="RH-AQG-III Hydrogen Dryer"
      description="Third-generation hydrogen drying and humidity control for generator hydrogen systems, with purification support and three-tower adsorption design."
      heroPoints={[
        "Hydrogen drying and humidity control",
        "Hydrogen purification support",
        "Three-tower adsorption design",
        "Intelligent operating control",
      ]}
      gallery={["/products/rh-aqg-iii/rh-aqg-iii-1.jpg", "/products/rh-aqg-iii/rh-aqg-iii-2.jpg", "/products/rh-aqg-iii/rh-aqg-iii-3.jpg"]}
      overview="The RH-AQG-III third-generation hydrogen dryer uses an innovative three-tower structure with intelligent operating control. During normal operation, the three towers alternate between drying, standby, and regeneration states. When humidity becomes too high, the standby drying tower can be brought into operation immediately, helping the system adapt to different generator operating conditions. This design supports hydrogen humidity control, hydrogen purity improvement, and safer, more efficient hydrogen-cooled generator operation."
      applications={[
        "Hydrogen drying",
        "Generator humidity control",
        "Hydrogen purification support",
        "Hydrogen-cooled generator systems",
        "Online dew point management",
        "Power industry hydrogen process support",
      ]}
      problems={[
        "Controls hydrogen humidity in generator systems where moisture affects operating safety and efficiency",
        "Provides flexible drying capacity under changing generator humidity conditions",
        "Improves hydrogen quality by supporting higher purity and lower micro-oxygen conditions",
        "Reduces operating risk with intelligent regeneration, tower status indication, and fault diagnosis support",
      ]}
      features={[
        "Uses third-generation hydrogen drying technology for reliable and efficient humidity control within standard requirements",
        "Supports hydrogen purification through membrane separation to raise hydrogen purity above 99%",
        "Uses a three-tower adsorption design with one tower drying, one tower regenerating, and one tower on standby",
        "Equips each tower with two independent heaters, one duty and one standby, for long-term reliable operation",
        "Uses intelligent heaters with star layout to raise internal tower temperature to 180 °C for faster adsorbent regeneration",
        "Provides tower state lights, multiple intelligent control modes, and fault diagnosis analysis functions",
      ]}
      specs={[
        { label: "Product name", value: "RH-AQG-III hydrogen dryer" },
        { label: "Product type", value: "Hydrogen drying and humidity control system" },
        { label: "Hydrogen treatment capacity", value: "100 m3/h (NPT)" },
        { label: "Hydrogen dryer inlet/outlet dew point", value: "10 / -30 to -15 °C" },
        { label: "Cooling water inlet/outlet pressure", value: "200 to 1000 kPa" },
        { label: "Cooling water inlet/outlet temperature", value: "Less than or equal to 38 °C" },
        { label: "Gas dew point measurement range", value: "-40 to +100 °C" },
        { label: "Signal output", value: "4 to 20 mA" },
        { label: "Hydrogen dryer flange", value: "DN40" },
        { label: "Drain trap", value: "Automatic drainage" },
        { label: "Compressed air supply pressure", value: "0.5 to 0.8 MPa" },
        { label: "Explosion-proof rating", value: "Electrical parts meet IIC T4 explosion-proof grade" },
        { label: "Power supply", value: "380 VAC, 50 Hz" },
        { label: "Rated power", value: "14 kW" },
      ]}
      solutionText="The RH-AQG-III fits into a complete hydrogen process solution as a drying, humidity control, and purification support system. It works together with purity analyzers, dew point analyzers, oxygen analyzers, and hydrogen monitoring systems to help maintain stable gas quality in hydrogen-cooled generator applications."
      industries={[
        { title: "Power plants", text: "Designed for hydrogen-cooled generator systems in power industry applications." },
        { title: "Generator humidity control", text: "Supports fixed hydrogen drying and humidity control in generator hydrogen systems." },
        { title: "Hydrogen purification support", text: "Useful where humidity control and hydrogen purity improvement must work together." },
        { title: "High-efficiency operations", text: "Helps reduce windage loss and support safer generator operation through better gas condition control." },
        { title: "Intelligent process control", text: "Suitable for applications that need automatic tower switching, regeneration, and fault analysis." },
        { title: "Critical hydrogen quality systems", text: "Supports demanding hydrogen gas treatment tasks where moisture and purity matter together." },
      ]}
      faqItems={[
        { question: "What is the RH-AQG-III used for?", answer: "It is used for hydrogen drying, humidity control, and hydrogen purification support in generator hydrogen systems." },
        { question: "What is special about the RH-AQG-III design?", answer: "It uses a three-tower adsorption design with intelligent control and flexible response to changing humidity conditions." },
        { question: "Can it support hydrogen purification as well as drying?", answer: "Yes. It includes purification support that can help increase hydrogen purity above 99%." },
        { question: "Does it include automatic drainage?", answer: "Yes. It includes automatic drainage through a float-type drain trap arrangement." },
        { question: "Is it intended for power plant hydrogen systems?", answer: "Yes. It is designed for hydrogen-cooled generator applications in power plants." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RH-AQG-III hydrogen dryer and related generator hydrogen drying and humidity control applications."
    />
  );
}
