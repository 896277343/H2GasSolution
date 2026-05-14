import { MetadataRoute } from "next";
import { getAllPostsForSitemap } from "@/lib/wordpress";
import { getRouteLastModified } from "@/lib/lastmod";
import { siteConfig } from "@/site.config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostsForSitemap();

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.site_domain}`,
      lastModified: getRouteLastModified("/"),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: `${siteConfig.site_domain}/hydrogen-gas`,
      lastModified: getRouteLastModified("/hydrogen-gas"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.site_domain}/hydrogen-solutions`,
      lastModified: getRouteLastModified("/hydrogen-solutions"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.site_domain}/industries`,
      lastModified: getRouteLastModified("/industries"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.site_domain}/contact`,
      lastModified: getRouteLastModified("/contact"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products`,
      lastModified: getRouteLastModified("/products"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.site_domain}/products/portable-hydrogen-leak-detector-na-1`,
      lastModified: getRouteLastModified("/products/portable-hydrogen-leak-detector-na-1"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/portable-hydrogen-leak-detector-na-8`,
      lastModified: getRouteLastModified("/products/portable-hydrogen-leak-detector-na-8"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/fixed-hydrogen-leak-monitoring-system-na1000ms`,
      lastModified: getRouteLastModified("/products/fixed-hydrogen-leak-monitoring-system-na1000ms"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-purity-sensor-tcm101-h2`,
      lastModified: getRouteLastModified("/products/hydrogen-purity-sensor-tcm101-h2"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/micro-hydrogen-concentration-detector-tcm200`,
      lastModified: getRouteLastModified("/products/micro-hydrogen-concentration-detector-tcm200"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/industrial-hydrogen-concentration-sensor-pdm300`,
      lastModified: getRouteLastModified("/products/industrial-hydrogen-concentration-sensor-pdm300"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/fuel-cell-hydrogen-sensor-fc-h2`,
      lastModified: getRouteLastModified("/products/fuel-cell-hydrogen-sensor-fc-h2"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/pem-water-electrolysis-hydrogen-generation-system`,
      lastModified: getRouteLastModified("/products/pem-water-electrolysis-hydrogen-generation-system"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b`,
      lastModified: getRouteLastModified("/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/portable-hydrogen-analyzer-ra601h-ii`,
      lastModified: getRouteLastModified("/products/portable-hydrogen-analyzer-ra601h-ii"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/online-hydrogen-leak-monitoring-system-na1000ja`,
      lastModified: getRouteLastModified("/products/online-hydrogen-leak-monitoring-system-na1000ja"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-purity-analyzer-7866-7872d`,
      lastModified: getRouteLastModified("/products/hydrogen-purity-analyzer-7866-7872d"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/oxygen-in-hydrogen-analyzer-ra1630b`,
      lastModified: getRouteLastModified("/products/oxygen-in-hydrogen-analyzer-ra1630b"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/online-oxygen-in-hydrogen-analyzer-ra1630`,
      lastModified: getRouteLastModified("/products/online-oxygen-in-hydrogen-analyzer-ra1630"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/online-precision-dew-point-meter-ra242j`,
      lastModified: getRouteLastModified("/products/online-precision-dew-point-meter-ra242j"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-purity-analyzer-rs-301on`,
      lastModified: getRouteLastModified("/products/hydrogen-purity-analyzer-rs-301on"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-quality-analyzer-rs301on-iii`,
      lastModified: getRouteLastModified("/products/hydrogen-quality-analyzer-rs301on-iii"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/online-hydrogen-purity-analyzer-rs301on`,
      lastModified: getRouteLastModified("/products/online-hydrogen-purity-analyzer-rs301on"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/integrated-hydrogen-control-unit-jcqk`,
      lastModified: getRouteLastModified("/products/integrated-hydrogen-control-unit-jcqk"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-dryer-rh-aqg-iii`,
      lastModified: getRouteLastModified("/products/hydrogen-dryer-rh-aqg-iii"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-purification-compensation-unit-rlhj68-1`,
      lastModified: getRouteLastModified("/products/hydrogen-purification-compensation-unit-rlhj68-1"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products/hydrogen-purification-unit-rlhj68`,
      lastModified: getRouteLastModified("/products/hydrogen-purification-unit-rlhj68"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/posts`,
      lastModified: getRouteLastModified("/posts"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/pages`,
      lastModified: getRouteLastModified("/pages"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.site_domain}/posts/authors`,
      lastModified: getRouteLastModified("/posts/authors"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.site_domain}/posts/categories`,
      lastModified: getRouteLastModified("/posts/categories"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.site_domain}/posts/tags`,
      lastModified: getRouteLastModified("/posts/tags"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.site_domain}/posts/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticUrls, ...postUrls];
}
