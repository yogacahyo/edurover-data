import React from "react";
import Link from "next/link";
import {
  BarChart3,
  MessageCircle,
  Globe,
  ExternalLink,
  Mail,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";

const socialLinks = [
  { Icon: MessageCircle, label: "Twitter / X", href: "#" },
  { Icon: Globe, label: "LinkedIn", href: "#" },
  { Icon: ExternalLink, label: "Instagram", href: "#" },
];

const trustStats = [
  "70+ Verified Sources",
  "2,300+ Indicators",
  "Data Stories & Series",
];

const footerLinks = {
  Product: [
    { label: "Use Cases", href: ROUTES.useCases },
    { label: "Data Insight", href: ROUTES.dataInsight },
    { label: "Data Series", href: ROUTES.dataSeries },
    { label: "Pricing", href: ROUTES.pricing },
  ],
  Company: [
    { label: "Methodology", href: ROUTES.methodology },
    { label: "About", href: ROUTES.about },
    { label: "Contact", href: ROUTES.contact },
    { label: "Careers", href: "#" },
  ],
  Support: [
    { label: "Privacy Policy", href: "#" },
    { label: "Disclaimer", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Trust stats bar */}
        <div className="flex flex-wrap items-center gap-3 mb-12 pb-8 border-b border-slate-800">
          {trustStats.map((stat) => (
            <span
              key={stat}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700"
            >
              {stat}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href={ROUTES.home} className="flex items-center gap-2.5 mb-4">
              <div className="p-1.5 rounded-lg bg-blue-600 text-white">
                <BarChart3 className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Edurover<span className="text-blue-400">Data</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Transform raw data into actionable insights with our advanced
              analytics platform.
            </p>
            <a
              href="mailto:contact@eduroverdata.com"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6"
            >
              <Mail className="h-4 w-4 flex-shrink-0" />
              contact@eduroverdata.com
            </a>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Edurover Data. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link
              href="#"
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              Disclaimer
            </Link>
            <Link
              href="#"
              className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
            >
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
