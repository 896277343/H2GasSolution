import { Section, Container } from "@/components/craft";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { mainMenu, contentMenu } from "@/menu.config";
import { siteConfig } from "@/site.config";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      <Section>
        <Container className="grid md:grid-cols-[1.5fr_0.5fr_0.5fr] gap-12">
          <div className="flex flex-col gap-6 not-prose">
            <Link href="/">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-800 text-sm font-bold text-white shadow-sm">
                  H2
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-white">
                    H2 Gas Solution
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Hydrogen Gas Solutions
                  </span>
                </div>
              </div>
            </Link>
            <p className="text-slate-300">{siteConfig.site_description}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h5 className="font-medium text-base">Website</h5>
            {Object.entries(mainMenu).map(([key, href]) => (
              <Link
                className="text-slate-300 transition-colors hover:text-white"
                key={href}
                href={href}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h5 className="font-medium text-base">Capabilities</h5>
            {Object.entries(contentMenu).map(([key, href]) => (
              <Link
                className="text-slate-300 transition-colors hover:text-white"
                key={href}
                href={href}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))}
          </div>
        </Container>
        <Container className="not-prose flex flex-col gap-6 justify-between border-t border-white/10 md:flex-row md:items-center md:gap-2">
          <ThemeToggle />
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} {siteConfig.site_name}. Hydrogen
            products and engineered gas systems.
          </p>
        </Container>
      </Section>
    </footer>
  );
}
