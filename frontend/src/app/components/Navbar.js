"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/#features", label: "Features" },
  { href: "/upload", label: "Upload" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-slate-700/70 bg-slate-950/75 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="container-shell">
        <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-700/80 text-sky-300 transition-transform duration-300 group-hover:scale-105">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-sky-300">ResumeIQ</span>
                <span className="block text-sm font-semibold text-slate-100">AI Screening</span>
              </span>
            </Link>

            <div className="hidden items-center gap-7 md:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="hidden sm:inline-flex" asChild>
                <Link href="/upload" className="group">
                  Start Screening
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>

        {menuOpen && (
          <div className="animate-rise-up border-t border-[hsl(var(--border))]/70 py-3 md:hidden">
            <div className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900/70"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button size="sm" className="mt-2 w-full" asChild>
                  <Link href="/upload" onClick={() => setMenuOpen(false)}>
                    Start Screening
                  </Link>
                </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
