"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/site";
import { Shell } from "@/components/shell";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : ""
      }`}
    >
      <Shell className="flex h-16 items-center justify-between md:h-[4.5rem]">
        <a href="#top" className="text-sm tracking-[-0.02em] text-ink">
          {profile.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cv"
            className="hidden items-center gap-2 border border-line px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg sm:inline-flex"
          >
            <Download className="size-3.5" strokeWidth={1.5} />
            View CV
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <X className="size-4" strokeWidth={1.5} />
            ) : (
              <Menu className="size-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </Shell>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            key="mobile-nav"
            aria-label="Mobile"
            className="fixed inset-0 top-16 z-40 bg-bg lg:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Shell className="flex h-[calc(100svh-4rem)] flex-col justify-between py-10">
              <ul className="space-y-2">
                {nav.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.35 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-serif text-4xl italic tracking-[-0.03em]"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <Link
                href="/cv"
                onClick={() => setOpen(false)}
                className="inline-flex w-fit items-center gap-2 border border-ink px-4 py-3 text-[11px] uppercase tracking-[0.16em]"
              >
                <Download className="size-3.5" strokeWidth={1.5} />
                View CV
              </Link>
            </Shell>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
