import Link from "next/link";
import Image from "next/image";
import { FOOTER_LINKS, SITE } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

const SOCIALS = [
  { href: "https://twitter.com/lambdata", label: "Twitter" },
  { href: "https://linkedin.com/company/lambdata", label: "LinkedIn" },
  { href: "https://github.com/lambdata", label: "GitHub" },
] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#050505]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.png" alt="Lambdata" width={40} height={40} className="size-10" />
              <span className="font-heading text-xl font-bold tracking-wider">
                <span className="text-emerald-400">LAMB</span>
                <span className="text-muted-foreground">DATA</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE.tagline}. Building the data foundation for Africa&apos;s AI future.
            </p>
            <div className="mt-6 flex gap-4">
              {SOCIALS.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-emerald-400"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{category}</h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-emerald-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-12 bg-white/5" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Sovereign AI Data Infrastructure for Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
