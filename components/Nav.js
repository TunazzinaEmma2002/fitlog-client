"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { useStore } from "@/lib/store";

const links = [
  { href: "/", label: "Workouts" },
  { href: "/routine", label: "Routine" },
  { href: "/plan", label: "My Plan" },
  { href: "/coach", label: "Coach" },
];

export default function Nav() {
  const pathname = usePathname();
  const { plan, saved } = useStore();
  const isActive = (href) =>
    href === "/" ? pathname === "/" || pathname.startsWith("/exercise") : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold uppercase text-white">
          <Logo size={26} bare /> FitLog
        </Link>

        <nav className="order-3 flex w-full justify-center gap-1 overflow-x-auto sm:order-2 sm:w-auto" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive(l.href) ? "bg-lime/15 text-lime" : "text-muted hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="order-2 flex items-center gap-4 text-sm sm:order-3">
          <Link href="/plan" className="flex items-center gap-2 text-white">
            Plan
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1.5 text-xs font-bold text-black">
              {plan.length}
            </span>
          </Link>
          <Link href="/plan?tab=saved" className="flex items-center gap-2 text-muted hover:text-white">
            Saved
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full border border-line px-1.5 text-xs text-white">
              {saved.length}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
