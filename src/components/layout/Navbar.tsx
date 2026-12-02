"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Header: the BuildOne logo and the one page of the site, 3D & Material Cost Estimation. It is only at the top: it scrolls away with the page. */
export default function Navbar() {
  const pathname = usePathname();

  const isActive = pathname === "/calculator";

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent py-6">
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent pointer-events-none -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center group" aria-label="BuildOne home">
            <span className="font-black text-xl md:text-2xl tracking-wide flex items-center gap-0">
              <span className="text-white">Build</span>
              <span className="text-primary">One</span>
            </span>
          </Link>

          {/* The one page: centred in the header (on phones, where the logo would touch it, it sits at the right) */}
          <nav className="md:absolute md:left-1/2 md:-translate-x-1/2">
            <Link
              href="/calculator"
              className="relative py-2 text-sm sm:text-[15px] font-medium transition-colors group flex items-center"
            >
              <span className={isActive ? "text-primary font-bold" : "text-white/80 group-hover:text-primary transition-colors"}>
                3D &amp; Material Cost Estimation
              </span>
              <div className={`absolute -bottom-1 left-0 right-0 h-[2px] bg-primary rounded-full transition-transform origin-left duration-300 ease-out ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          </nav>

          {/* Empty slot at the right of the header: a page can put its own controls here (hidden on phones) */}
          <div id="header-slot" className="hidden xl:flex items-center justify-end min-w-[1px]" />
        </div>
      </div>
    </header>
  );
}
