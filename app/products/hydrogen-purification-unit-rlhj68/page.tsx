import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/products/product-page-template";

export const metadata: Metadata = {
  title: "RLHJ68 Hydrogen Purification Unit",
  description:
    "Explore the RLHJ68 hydrogen purification unit for hydrogen impurity separation, hydrogen purity improvement, and generator efficiency support.",
  alternates: {
    canonical: "/products/hydrogen-purification-unit-rlhj68",
  },
};

export default function Page() {
  return (
    <ProductPageTemplate
      path="/products/hydrogen-purification-unit-rlhj68"
      badge="Hydrogen Purification Unit"
      marker="Hydrogen Process Control"
      title="RLHJ68 Hydrogen Purification Unit"
      description="Hydrogen purification for separating oxygen, nitrogen, and carbon dioxide impurities while improving hydrogen purity in generator hydrogen systems."
      heroPoints={[
        "Hydrogen separation and purification",
        "Raises generator hydrogen purity",
        "Improves generation efficiency",
        "Dedicated hydrogen compressor design",
      ]}
      gallery={["/products/rlhj68/rlhj68-1.jpg", "/products/rlhj68/rlhj68-2.jpg", "/products/rlhj68/rlhj68-3.jpg"]}
      overview="The RLHJ68 hydrogen purification unit uses patented separation technology to remove impurity gases such as oxygen, nitrogen, and carbon dioxide from hydrogen. It is designed for hydrogen-cooled generator sites where the traditional purge-and-refill method does not maintain a high enough hydrogen purity level. By increasing hydrogen purity to 99% or above, it helps improve generator performance and supports safer and more efficient operation."
      applications={[
        "Hydrogen purification",
        "Generator hydrogen purity improvement",
        "Impurity gas separation",
        "Hydrogen-cooled generator systems",
        "Power plant efficiency support",
        "Fixed hydrogen quality treatment",
      ]}
      problems={[
        "Removes oxygen, nitrogen, carbon dioxide, and other impurities from generator hydrogen systems",
        "Helps sites that cannot maintain high hydrogen purity through purge-and-refill methods alone",
        "Improves generator hydrogen purity to 99% or above for better operating efficiency",
        "Supports safer and more reliable hydrogen process control with dedicated compression and automatic purity tracking",
      ]}
      features={[
        "Uses high-separation-coefficient, high-hydrogen-yield separation modules to remove impurity gases",
        "Provides purified hydrogen with purity above 99%",
        "Uses continuous pressure-difference-driven gas separation components for reliable operation",
        "Offers long service life, with separation system life up to 10 years or more",
        "Uses compact structure with smaller footprint and easier installation",
        "Includes a zero-leak hydrogen-dedicated magnetic coupling compressor with long-life cylinder treatment and low maintenance needs",
      ]}
      specs={[
        { label: "Product name", value: "RLHJ68 hydrogen purification unit" },
        { label: "Product type", value: "Hydrogen purification and separation unit" },
        { label: "Feed gas flow", value: "60 m3/h" },
        { label: "Inlet gas pressure", value: "0.25 to 0.6 MPa" },
        { label: "Generator purity improvement", value: "At least 99%" },
        { label: "Power supply", value: "380 VAC" },
        { label: "Power", value: "9 kW" },
        { label: "Dimensions", value: "1870 mm x 1260 mm x 2165 mm" },
        { label: "Weight", value: "1500 kg" },
      ]}
      solutionText="The RLHJ68 fits into a complete generator hydrogen process solution as a purification and impurity separation unit. It works together with hydrogen compensation systems, hydrogen analyzers, dew point monitoring, and leak detection equipment to help maintain higher gas purity and safer generator operation."
      industries={[
        { title: "Power plants", text: "Designed for hydrogen-cooled generator systems that need higher and more stable hydrogen purity." },
        { title: "Generator efficiency improvement", text: "Useful where hydrogen purity directly affects generator performance and operating loss." },
        { title: "Hydrogen quality treatment", text: "Supports fixed separation and purification of hydrogen in generator-related systems." },
        { title: "Impurity gas removal", text: "Suitable for applications where oxygen, nitrogen, and carbon dioxide must be removed from hydrogen." },
        { title: "High-purity hydrogen applications", text: "Helps sites maintain hydrogen quality above the level achievable by purge-and-refill alone." },
        { title: "Long-life process equipment", text: "Useful where long service life, precise control, and lower maintenance are important." },
      ]}
      faqItems={[
        { question: "What is the RLHJ68 used for?", answer: "It is used to separate impurity gases from hydrogen and improve hydrogen purity in generator hydrogen systems." },
        { question: "What impurities can it remove?", answer: "It can remove oxygen, nitrogen, carbon dioxide, and other impurity gases from hydrogen." },
        { question: "What purity level can it help achieve?", answer: "It is designed to raise generator hydrogen purity to 99% or above." },
        { question: "Does it use a dedicated hydrogen compressor?", answer: "Yes. It uses a zero-leak hydrogen-dedicated magnetic coupling compressor." },
        { question: "Who is this unit designed for?", answer: "It is designed for sites where traditional purge-and-refill methods are not enough to maintain high hydrogen purity." },
      ]}
      ctaText="Contact us for quote support, datasheet details, lead time, and product matching for the RLHJ68 hydrogen purification unit and related generator hydrogen purity improvement applications."
    />
  );
}
