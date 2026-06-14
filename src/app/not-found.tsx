import { Search, Home } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-16 text-center">
      <div className="flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-indigo-50 text-indigo-500">
        <Search className="w-8 h-8" aria-hidden="true" />
      </div>

      <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-2">
        404
      </p>
      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        Page not found
      </h1>
      <p className="text-slate-500 max-w-md mb-8">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
        have been moved, deleted, or the URL might be incorrect.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          Go home
        </Link>
        <Link
          href="/use-cases"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-colors"
        >
          Explore use cases
        </Link>
      </div>
    </div>
  );
}
