import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/nav/mobile-nav";
import { mainMenu } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface NavProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export function Nav({ className, children, id }: NavProps) {
  return (
    <nav
      className={cn(
        "sticky z-50 top-0 border-b border-white/10 bg-background/90 backdrop-blur",
        className,
      )}
      id={id}
    >
      <div
        id="nav-container"
        className="max-w-5xl mx-auto py-4 px-6 sm:px-8 flex justify-between items-center"
      >
        <Link
          className="hover:opacity-75 transition-all flex gap-4 items-center"
          href="/"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-800 text-sm font-bold text-white shadow-sm">
            H2
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-950">
              H2 Gas Solution
            </span>
            <span className="text-[11px] text-slate-500">
              Hydrogen Gas Solutions
            </span>
          </div>
        </Link>
        {children}
        <div className="flex items-center gap-2">
          <div className="mx-2 hidden md:flex">
            {Object.entries(mainMenu).map(([key, href]) => (
              <Button key={href} asChild variant="ghost" size="sm">
                <Link href={href}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Link>
              </Button>
            ))}
          </div>
          <Button
            asChild
            className="hidden rounded-full border border-blue-900/30 bg-blue-900 px-5 text-white shadow-sm hover:bg-blue-800 sm:flex"
          >
            <Link href="/contact">Request a Proposal</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </nav>
  );
}
