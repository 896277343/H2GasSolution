import { siteConfig } from "@/site.config";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

type WebPageSchemaOptions = {
  title: string;
  description: string;
  path: string;
  type?: string;
  breadcrumbItems?: BreadcrumbItem[];
  about?: Array<Record<string, unknown>>;
  mentions?: Array<Record<string, unknown>>;
};

type CollectionPageSchemaOptions = WebPageSchemaOptions & {
  itemListElement?: Array<Record<string, unknown>>;
};

type ProductSchemaOptions = {
  name: string;
  description: string;
  path: string;
  images: string[];
  category?: string;
  specs?: ProductSpec[];
  keywords?: string[];
};

const organizationId = `${siteConfig.site_domain}#organization`;
const websiteId = `${siteConfig.site_domain}#website`;

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return path.startsWith("/")
    ? `${siteConfig.site_domain}${path}`
    : `${siteConfig.site_domain}/${path}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.site_name,
    url: siteConfig.site_domain,
    description: siteConfig.site_description,
    brand: siteConfig.site_name,
    knowsAbout: [
      "Hydrogen gas detection",
      "Hydrogen sensors",
      "Hydrogen analyzers",
      "Hydrogen leak monitoring",
      "Hydrogen process control",
      "Hydrogen purification and drying systems",
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: siteConfig.site_domain,
    name: siteConfig.site_name,
    description: siteConfig.site_description,
    publisher: {
      "@id": organizationId,
    },
    inLanguage: "en",
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqItems: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
  type = "WebPage",
  breadcrumbItems,
  about,
  mentions,
}: WebPageSchemaOptions) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: {
      "@id": websiteId,
    },
    about,
    mentions,
    inLanguage: "en",
    publisher: {
      "@id": organizationId,
    },
    author: {
      "@id": organizationId,
    },
  };

  if (breadcrumbItems?.length) {
    schema.breadcrumb = {
      "@id": `${absoluteUrl(path)}#breadcrumb`,
    };
  }

  return schema;
}

export function buildCollectionPageSchema({
  itemListElement,
  ...pageOptions
}: CollectionPageSchemaOptions) {
  return {
    ...buildWebPageSchema({ ...pageOptions, type: "CollectionPage" }),
    mainEntity: itemListElement
      ? {
          "@type": "ItemList",
          itemListElement,
        }
      : undefined,
  };
}

export function buildProductSchema({
  name,
  description,
  path,
  images,
  category,
  specs = [],
  keywords = [],
}: ProductSchemaOptions) {
  const productName =
    specs.find((item) => item.label.toLowerCase() === "product name")?.value ??
    name;
  const model = productName.split(" ")[0];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(path)}#product`,
    name: productName,
    description,
    url: absoluteUrl(path),
    image: images.map((image) => absoluteUrl(image)),
    brand: {
      "@type": "Brand",
      name: siteConfig.site_name,
    },
    manufacturer: {
      "@id": organizationId,
    },
    category,
    model,
    keywords,
    additionalProperty: specs.map((item) => ({
      "@type": "PropertyValue",
      name: item.label,
      value: item.value,
    })),
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Industrial buyers and engineering teams",
    },
  };
}
