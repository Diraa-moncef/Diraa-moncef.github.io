"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { asset } from "@/lib/asset";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-white/[0.06] bg-void/75 backdrop-blur-xl" : ""}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Navigation principale">
        <a href="#top" className="group flex items-center gap-2.5 font-mono text-sm">
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-crimson-500/50 bg-bone-50 ring-2 ring-crimson-500/10 transition group-hover:shadow-glow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/avatar.webp")} alt={profile.name} width={36} height={36} className="h-full w-full object-cover" />
          </span>
          <span className="hidden text-bone-200 sm:inline">
            <span className="text-crimson-400">~/</span>{profile.handle}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-md px-3 py-2 text-sm transition ${active === l.href ? "text-white" : "text-bone-400 hover:text-white"}`}
              >
                {active === l.href && (
                  <motion.span layoutId="nav-active" className="absolute inset-0 -z-10 rounded-md bg-white/[0.06]" transition={{ type: "spring", stiffness: 400, damping: 35 }} />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={asset(profile.cvUrl)} download className="btn-ghost hidden !px-4 !py-2 sm:inline-flex">
            <Download className="h-4 w-4" /> CV
          </a>
          <button onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-md border border-white/10 lg:hidden" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.06] bg-void/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col py-4">
              {navLinks.map((l, i) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-center gap-3 py-3 font-display text-lg text-bone-200">
                    <span className="font-mono text-xs text-crimson-400">0{i + 1}</span>{l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
