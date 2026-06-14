"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, BarChart3, ChevronDown, Search, Globe } from "lucide-react";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/constants/routes";

const sectorLinks = [
  { label: "Agroindustri", href: "/sectors/agroindustri" },
  { label: "Demografi", href: "/sectors/demografi" },
  { label: "Ekonomi & Makro", href: "/sectors/ekonomi-makro" },
  { label: "Energi", href: "/sectors/energi" },
  { label: "Kelautan", href: "/sectors/kelautan" },
  { label: "Ketenagakerjaan", href: "/sectors/ketenagakerjaan" },
  { label: "Keuangan", href: "/sectors/keuangan" },
  { label: "Layanan Kesehatan", href: "/sectors/layanan-kesehatan" },
  { label: "Lingkungan", href: "/sectors/lingkungan" },
  { label: "Moneter", href: "/sectors/moneter" },
];

const navLinks = [
  {
    label: "Sectors",
    href: "#",
    children: sectorLinks,
  },
  {
    label: "Data",
    href: "#",
    children: [
      { label: "Data Insight", href: ROUTES.dataInsight },
      { label: "Data Series", href: ROUTES.dataSeries },
    ],
  },
  { label: "Methodology", href: ROUTES.methodology },
  { label: "Pricing", href: ROUTES.pricing },
  { label: "About", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState<"ID" | "EN">("ID");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus and search on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
    setIsSearchOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        isScrolled
          ? "bg-white/80 backdrop-blur-lg border-b border-slate-200/60 shadow-sm"
          : "bg-white/60 backdrop-blur-md",
      )}
    >
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={ROUTES.home} className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white group-hover:bg-blue-700 transition-colors">
              <BarChart3 className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">
              Edurover<span className="text-blue-600">Data</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                link.children?.some((c) => pathname === c.href);

              if (link.children) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={cn(
                        "inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        isActive
                          ? "text-blue-600 bg-blue-50"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50",
                      )}
                      aria-expanded={openDropdown === link.label}
                    >
                      {link.label}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>

                    {openDropdown === link.label && (
                      <div className="absolute top-full left-0 pt-1 z-50">
                        <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-2 min-w-[220px]">
                          {link.children.map((child) => (
                            <Link
                              key={`${link.label}-${child.label}`}
                              href={child.href}
                              className={cn(
                                "block px-3 py-2 rounded-lg text-sm transition-colors",
                                pathname === child.href
                                  ? "bg-blue-50 text-blue-600 font-medium"
                                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "text-blue-600 bg-blue-50"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-2 mr-4">
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setIsMobileMenuOpen(false);
              }}
              className="inline-flex items-center justify-center p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle search"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setIsMobileMenuOpen(false);
              }}
              className="inline-flex items-center justify-center p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors lg:hidden"
              aria-label="Toggle search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setLanguage(language === "ID" ? "EN" : "ID")}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 text-sm font-medium text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
              <Globe className="h-4 w-4" />
              <span className="ml-1">{language}</span>
            </button>
            <Link
              href={ROUTES.contact}
              className="hidden md:inline-flex px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-sm"
            >
              Get Started
            </Link>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                setIsSearchOpen(false);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-slate-700" />
              ) : (
                <Menu className="h-5 w-5 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isSearchOpen && (
        <div className="absolute inset-x-0 top-full z-50 bg-white border-t border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search indicators, stories, datasets..."
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-lg">
          <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label}>
                    <button
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === link.label ? null : link.label,
                        )
                      }
                      className="flex items-center justify-between w-full px-3 min-h-[44px] py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          openDropdown === link.label && "rotate-180",
                        )}
                      />
                    </button>
                    {openDropdown === link.label && (
                      <div className="ml-4 space-y-0.5">
                        {link.children.map((child) => (
                          <Link
                            key={`${link.label}-${child.label}`}
                            href={child.href}
                            className={cn(
                              "flex items-center px-3 min-h-[44px] text-sm rounded-lg",
                              pathname === child.href
                                ? "text-blue-600 bg-blue-50 font-medium"
                                : "text-slate-500 hover:text-slate-900 hover:bg-slate-50",
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center px-3 min-h-[44px] text-sm font-medium rounded-lg",
                    pathname === link.href
                      ? "text-blue-600 bg-blue-50"
                      : "text-slate-700 hover:bg-slate-50",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={ROUTES.contact}
              className="block w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors mt-2"
            >
              Get Started
            </Link>
            <Link
              href={ROUTES.pricing}
              className="block w-full text-center px-4 py-2.5 text-sm font-medium text-amber-700 bg-amber-50 border border-amber-300 rounded-lg hover:bg-amber-100 transition-colors"
            >
              Subscribe
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
