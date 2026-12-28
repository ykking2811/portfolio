"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "../../public/logo.jpg";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/gaming", label: "Gaming" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const container = navRef.current;
    if (!container) return;
    const activeLink = container.querySelector<HTMLAnchorElement>(`[data-active="true"]`);
    if (activeLink) {
      setIndicator({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
      });
    } else {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/80">
        <div className="flex justify-between items-center h-16 px-6 md:px-12 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 btn-tactile">
            <Image src={logo} alt="YK Logo" width={32} height={32} className="rounded" suppressHydrationWarning />
          </Link>
          <div className="flex md:hidden items-center gap-3">
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-3 py-1.5 rounded-md font-bold text-xs inline-flex items-center justify-center shadow btn-tactile"
            >
              Resume
            </Link>
          </div>
          <div ref={navRef} className="hidden md:flex gap-8 items-center font-body text-label-md tracking-tight relative">
            {/* Continuous Sliding Active Indicator */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 h-0.5 bg-primary rounded-full pointer-events-none"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.opacity,
                transition:
                  "transform 240ms var(--ease-out), width 240ms var(--ease-out), opacity 160ms var(--ease-out)",
              }}
            />
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  className={`relative py-1 transition-colors duration-150 btn-tactile ${
                    active ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold hover:brightness-110 hover:-translate-y-0.5 btn-tactile text-sm inline-flex items-center justify-center shadow-md hover:shadow-primary/20"
            >
              Resume
            </Link>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation Bar (Mobile) */}
      <nav className="fixed bottom-0 w-full z-50 md:hidden bg-surface-container-high/90 backdrop-blur-xl border-t border-outline-variant shadow-2xl">
        <div className="flex justify-around items-center h-16 pb-safe">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center btn-tactile ${
              pathname === "/" ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <span className="material-symbols-outlined" style={pathname === "/" ? { fontVariationSettings: "'FILL' 1" } : {}}>
              home
            </span>
            <span className="font-body text-[10px] uppercase tracking-widest mt-1">Home</span>
          </Link>
          <Link
            href="/projects"
            className={`flex flex-col items-center justify-center btn-tactile ${
              isActive("/projects") ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive("/projects") ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              work_outline
            </span>
            <span className="font-body text-[10px] uppercase tracking-widest mt-1">Projects</span>
          </Link>
          <Link
            href="/gaming"
            className={`flex flex-col items-center justify-center btn-tactile ${
              pathname === "/gaming" ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={pathname === "/gaming" ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              sports_esports
            </span>
            <span className="font-body text-[10px] uppercase tracking-widest mt-1">Gaming</span>
          </Link>
          <Link
            href="/about"
            className={`flex flex-col items-center justify-center btn-tactile ${
              pathname === "/about" ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={pathname === "/about" ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              person_outline
            </span>
            <span className="font-body text-[10px] uppercase tracking-widest mt-1">About</span>
          </Link>
          <Link
            href="/contact"
            className={`flex flex-col items-center justify-center btn-tactile ${
              pathname === "/contact" ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={pathname === "/contact" ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              mail_outline
            </span>
            <span className="font-body text-[10px] uppercase tracking-widest mt-1">Contact</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
