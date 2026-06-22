import Link from "next/link";
import { Sparkles } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Content Handbook", href: "/handbook" },
    { label: "Product Library", href: "/products" },
    { label: "Creator Generator", href: "/generator" },
  ],
  Resources: [
    { label: "Case Studies", href: "/cases" },
    { label: "Templates", href: "/templates" },
  ],
  About: [
    {
      label: "Built for SG Creators",
      href: "#",
    },
    {
      label: "Creator Economy",
      href: "#",
    },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-white mt-auto">
      <div className="container-site py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-surface-900 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-surface-900">CreatorHub</span>
            </Link>
            <p className="body-sm text-surface-400 max-w-xs">
              Content intelligence for Singapore TikTok creators. Discover
              products, get script ideas, and grow your presence.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-surface-500 hover:text-surface-800 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-surface-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-400">
            &copy; {new Date().getFullYear()} CreatorHub SG. Built for Singapore
            TikTok creators.
          </p>
          <p className="text-xs text-surface-400">
            Content intelligence &middot; Not affiliated with TikTok
          </p>
        </div>
      </div>
    </footer>
  );
}
