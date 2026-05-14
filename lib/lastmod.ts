import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import path from "node:path";

const routeSourceMap: Record<string, string> = {
  "/": "app/page.tsx",
  "/hydrogen-gas": "app/hydrogen-gas/page.tsx",
  "/hydrogen-solutions": "app/hydrogen-solutions/page.tsx",
  "/industries": "app/industries/page.tsx",
  "/contact": "app/contact/page.tsx",
  "/products": "app/products/page.tsx",
  "/products/portable-hydrogen-leak-detector-na-1":
    "app/products/portable-hydrogen-leak-detector-na-1/page.tsx",
  "/products/portable-hydrogen-leak-detector-na-8":
    "app/products/portable-hydrogen-leak-detector-na-8/page.tsx",
  "/products/fixed-hydrogen-leak-monitoring-system-na1000ms":
    "app/products/fixed-hydrogen-leak-monitoring-system-na1000ms/page.tsx",
  "/products/hydrogen-purity-sensor-tcm101-h2":
    "app/products/hydrogen-purity-sensor-tcm101-h2/page.tsx",
  "/products/micro-hydrogen-concentration-detector-tcm200":
    "app/products/micro-hydrogen-concentration-detector-tcm200/page.tsx",
  "/products/industrial-hydrogen-concentration-sensor-pdm300":
    "app/products/industrial-hydrogen-concentration-sensor-pdm300/page.tsx",
  "/products/fuel-cell-hydrogen-sensor-fc-h2":
    "app/products/fuel-cell-hydrogen-sensor-fc-h2/page.tsx",
  "/products/pem-water-electrolysis-hydrogen-generation-system":
    "app/products/pem-water-electrolysis-hydrogen-generation-system/page.tsx",
  "/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b":
    "app/products/hydrogen-electric-coupled-energy-storage-system-h2pem-b/page.tsx",
  "/products/portable-hydrogen-analyzer-ra601h-ii":
    "app/products/portable-hydrogen-analyzer-ra601h-ii/page.tsx",
  "/products/online-hydrogen-leak-monitoring-system-na1000ja":
    "app/products/online-hydrogen-leak-monitoring-system-na1000ja/page.tsx",
  "/products/hydrogen-purity-analyzer-7866-7872d":
    "app/products/hydrogen-purity-analyzer-7866-7872d/page.tsx",
  "/products/oxygen-in-hydrogen-analyzer-ra1630b":
    "app/products/oxygen-in-hydrogen-analyzer-ra1630b/page.tsx",
  "/products/online-oxygen-in-hydrogen-analyzer-ra1630":
    "app/products/online-oxygen-in-hydrogen-analyzer-ra1630/page.tsx",
  "/products/online-precision-dew-point-meter-ra242j":
    "app/products/online-precision-dew-point-meter-ra242j/page.tsx",
  "/products/hydrogen-purity-analyzer-rs-301on":
    "app/products/hydrogen-purity-analyzer-rs-301on/page.tsx",
  "/products/hydrogen-quality-analyzer-rs301on-iii":
    "app/products/hydrogen-quality-analyzer-rs301on-iii/page.tsx",
  "/products/online-hydrogen-purity-analyzer-rs301on":
    "app/products/online-hydrogen-purity-analyzer-rs301on/page.tsx",
  "/products/integrated-hydrogen-control-unit-jcqk":
    "app/products/integrated-hydrogen-control-unit-jcqk/page.tsx",
  "/products/hydrogen-dryer-rh-aqg-iii":
    "app/products/hydrogen-dryer-rh-aqg-iii/page.tsx",
  "/products/hydrogen-purification-compensation-unit-rlhj68-1":
    "app/products/hydrogen-purification-compensation-unit-rlhj68-1/page.tsx",
  "/products/hydrogen-purification-unit-rlhj68":
    "app/products/hydrogen-purification-unit-rlhj68/page.tsx",
  "/posts": "app/posts/page.tsx",
  "/pages": "app/pages/page.tsx",
  "/posts/authors": "app/posts/authors/page.tsx",
  "/posts/categories": "app/posts/categories/page.tsx",
  "/posts/tags": "app/posts/tags/page.tsx",
};

function getGitLastModified(sourcePath: string) {
  try {
    const result = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", sourcePath],
      {
        cwd: process.cwd(),
        encoding: "utf-8",
        stdio: ["ignore", "pipe", "ignore"],
      },
    ).trim();

    return result ? new Date(result) : null;
  } catch {
    return null;
  }
}

function getFileLastModified(sourcePath: string) {
  try {
    return statSync(path.join(process.cwd(), sourcePath)).mtime;
  } catch {
    return null;
  }
}

export function getRouteLastModified(routePath: string) {
  const sourcePath = routeSourceMap[routePath];

  if (!sourcePath) {
    return new Date();
  }

  return getGitLastModified(sourcePath) ?? getFileLastModified(sourcePath) ?? new Date();
}
