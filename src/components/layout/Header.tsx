"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const items = [
  ["Solutions", "/solutions"],
  ["Industries", "/industries"],
  ["Work", "/work"],
  ["Company", "/about"],
  ["Insights", "/insights"],
] as const;
export default function Header() {
  const pathname = usePathname();
  const [openedFor, setOpenedFor] = useState<string | null>(null);
  const open = openedFor === pathname;
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          onClick={() => setOpenedFor(null)}
          aria-label="Quantara Labs home"
        >
          <Image
            src="/images/quantara-emblem.png"
            alt=""
            width={34}
            height={34}
          />
          <span>Quantara Labs</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {items.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname === href || pathname.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            className="cta primary small"
            href="/contact"
            onClick={() => setOpenedFor(null)}
          >
            Let&apos;s talk <ArrowUpRight size={15} />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenedFor(open ? null : pathname)}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="mobile-nav container"
          id="mobile-navigation"
          aria-label="Mobile navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpenedFor(null);
          }}
        >
          {items.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpenedFor(null)}
            >
              {label}
              <ArrowUpRight size={20} />
            </Link>
          ))}
          <Link href="/approach" onClick={() => setOpenedFor(null)}>
            Our approach
          </Link>
          <Link href="/diagnostic" onClick={() => setOpenedFor(null)}>
            Business diagnostic
          </Link>
        </nav>
      )}
    </header>
  );
}
