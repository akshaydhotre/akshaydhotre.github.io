"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/logo";

const navItems = [
  { id: "now", label: "Now" },
  { id: "about", label: "About" },
  { id: "experience", label: "Work" },
  { id: "projects", label: "Projects" },
];

function useActiveSection() {
  const [active, setActive] = useState(navItems[0].id);
  useEffect(() => {
    const offset = 100;
    const onScroll = () => {
      let current = navItems[0].id;
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function LiveCounter() {
  const [elapsed, setElapsed] = useState<{ y: number; m: number } | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const start = new Date("2019-06-01T00:00:00");
      const now = new Date();
      const totalMonths =
        (now.getFullYear() - start.getFullYear()) * 12 +
        now.getMonth() -
        start.getMonth() -
        (now.getDate() < start.getDate() ? 1 : 0);
      setElapsed({ y: Math.floor(totalMonths / 12), m: totalMonths % 12 });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  if (!elapsed) return <span className="text-accent">…</span>;
  return (
    <span className="text-accent tabular-nums">
      {elapsed.y} years {elapsed.m} months
    </span>
  );
}

export function Header() {
  const active = useActiveSection();

  return (
    <>
      {/* Sticky top bar */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
          <a href="#top" aria-label="Back to top" className="-m-2 p-2 text-ink">
            <Logo className="h-7 w-7" />
          </a>
          <nav className="flex items-center gap-4 text-sm sm:gap-6">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`transition-colors ${
                  active === id ? "text-accent" : "text-soft hover:text-ink"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Hero */}
      <header id="top" className="fade-in mx-auto max-w-3xl px-6 pt-32 pb-16">
        <h1 className="font-serif text-5xl leading-none tracking-tight text-ink sm:text-7xl">
          Akshay Dhotre
        </h1>
        <p className="mt-6 text-lg text-ink">
          Staff AI Engineer, Lattice Semiconductor
        </p>
        <p className="mt-1 text-sm text-soft">
          <span lang="hi">अक्षय</span> (ak-shay) means &ldquo;the imperishable&rdquo;
        </p>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-soft">
          I build AI agents and the platforms they run on. <LiveCounter />{" "}of
          production AI across contract intelligence, clinical decisions, and
          now chip design: fields that don&apos;t forgive mistakes.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
          <a href={`mailto:${siteConfig.email}`} className="text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">email</a>
          <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">github</a>
          <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">linkedin</a>
          <a href={siteConfig.links.resume} target="_blank" rel="noopener noreferrer" title={`updated ${siteConfig.links.resumeUpdated}`} className="text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">résumé</a>
        </div>
      </header>
    </>
  );
}
