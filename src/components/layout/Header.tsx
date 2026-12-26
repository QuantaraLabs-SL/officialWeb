"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const items = [
  ["Solutions", "/solutions"],
  ["Industries", "/industries"],
  ["Work", "/work"],
  ["Insights", "/insights"],
] as const;

const companyItems = [
  ["About Quantara Labs", "/about"],
  ["Our Approach", "/approach"],
  ["Business Diagnostic", "/diagnostic"],
] as const;

function isCompanyPath(pathname: string) {
  return companyItems.some(
    ([, href]) => pathname === href || pathname.startsWith(href + "/"),
  );
}

export default function Header() {
  const pathname = usePathname();
  const companyMenuId = useId();
  const companyRef = useRef<HTMLDivElement>(null);
  const [openedFor, setOpenedFor] = useState<string | null>(null);
  const [companyOpenedFor, setCompanyOpenedFor] = useState<string | null>(null);
  const open = openedFor === pathname;
  const companyOpen = companyOpenedFor === pathname;
  const companyCurrent = isCompanyPath(pathname);

  useEffect(() => {
    if (!companyOpen) return;
    function onPointer(event: MouseEvent) {
      if (!companyRef.current?.contains(event.target as Node)) {
        setCompanyOpenedFor(null);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setCompanyOpenedFor(null);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [companyOpen]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          onClick={() => {
            setOpenedFor(null);
            setCompanyOpenedFor(null);
          }}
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
          {items.slice(0, 3).map(([label, href]) => (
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
          <div className="nav-dropdown" ref={companyRef}>
            <button
              type="button"
              className="nav-dropdown-toggle"
              aria-expanded={companyOpen}
              aria-controls={companyMenuId}
              aria-haspopup="true"
              aria-current={companyCurrent ? "true" : undefined}
              onClick={() =>
                setCompanyOpenedFor((value) =>
                  value === pathname ? null : pathname,
                )
              }
            >
              Company
              <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div
              className="nav-dropdown-menu"
              id={companyMenuId}
              data-open={companyOpen ? "true" : "false"}
              inert={!companyOpen ? true : undefined}
            >
              {companyItems.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setCompanyOpenedFor(null)}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          {items.slice(3).map(([label, href]) => (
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
      <nav
        className="mobile-nav container"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        data-open={open ? "true" : "false"}
        hidden={!open}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpenedFor(null);
          }}
        >
          {items.slice(0, 3).map(([label, href]) => (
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
          {companyItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpenedFor(null)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/insights"
            aria-current={pathname === "/insights" ? "page" : undefined}
            onClick={() => setOpenedFor(null)}
          >
            Insights
          </Link>
        </nav>
    </header>
  );
}
