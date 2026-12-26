"use client";
import Link from "next/link";
import Image from "next/image";
import { services, industries, site } from "@/content/site";
import { openCookiePreferences } from "@/lib/cookies";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand">
            <Image
              src="/images/quantara-emblem.png"
              width={34}
              height={34}
              alt=""
            />
            <span>Quantara Labs</span>
          </Link>
          <p>
            Sri Lankan business systems and automation consultancy helping
            growing businesses work with clarity.
          </p>
          <div className="mono">Sri Lanka · International enquiries</div>
        </div>
        <div>
          <h3>Solutions</h3>
          {services.map((s) => (
            <Link key={s.slug} href={"/solutions/" + s.slug}>
              {s.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Industries & work</h3>
          {industries.map((i) => (
            <Link key={i.slug} href={"/industries/" + i.slug}>
              {i.name}
            </Link>
          ))}
          <Link href="/work">Selected work</Link>
        </div>
        <div>
          <h3>Connect</h3>
          <Link href="/about">About us</Link>
          <Link href="/approach">Our approach</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/diagnostic">Business diagnostic</Link>
          <Link href="/social">Quantara Social</Link>
          <Link href="/contact">Book a discovery call</Link>
          <a href={"mailto:" + site.email}>Email us</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Quantara Labs.</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <button onClick={openCookiePreferences}>Cookie preferences</button>
        </div>
      </div>
    </footer>
  );
}
