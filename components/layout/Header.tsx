"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import {
  Menu,
  X,
  Sparkles,
  BookOpen,
  Lightbulb,
  Wand2,
  FileText,
  LayoutTemplate,
  Globe,
} from "lucide-react";

const navItems = [
  { label: "Handbook", href: "/handbook", icon: BookOpen },
  { label: "Products", href: "/products", icon: Lightbulb },
  { label: "Generator", href: "/generator", icon: Wand2 },
  { label: "Cases", href: "/cases", icon: FileText },
  { label: "Templates", href: "/templates", icon: LayoutTemplate },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-surface-200">
      <div className="container-site">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-surface-900 flex items-center justify-center group-hover:bg-surface-800 transition-colors">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-surface-900 hidden sm:block">
              CreatorHub
            </span>
            <span className="text-xs text-surface-400 hidden lg:inline">
              SG
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-surface-100 text-surface-900"
                      : "text-surface-500 hover:text-surface-700 hover:bg-surface-50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right side: Lang toggle + mobile menu */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-surface-200 hover:bg-surface-50 hover:border-surface-300 transition-colors text-surface-600"
              title={lang === "en" ? "Switch to 中文" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5" />
              <span className={lang === "zh" ? "text-brand-600 font-bold" : ""}>
                {lang === "en" ? "EN" : "中"}
              </span>
              <span className="text-surface-300">|</span>
              <span className={lang === "en" ? "text-brand-600 font-bold" : ""}>
                {lang === "zh" ? "中文" : "ZH"}
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden btn-ghost p-2"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden border-t border-surface-200 bg-white animate-fade-in">
          <div className="container-site py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-surface-100 text-surface-900"
                    : "text-surface-600 hover:bg-surface-50"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
