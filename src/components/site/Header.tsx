import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, useCallback, useRef } from "react";
import { CalendarCheck, Menu, X, Globe, Check } from "lucide-react";
import logo from "@/assets/oasis logo.png";
import {
  useLanguage,
  languageLabels,
  languageNames,
  type Language,
} from "@/hooks/use-language";

const mainNav: { labelKey: keyof Translations; href: string }[] = [
  { labelKey: "nav_home", href: "/" },
  { labelKey: "nav_overview", href: "/ent/overview" },
  { labelKey: "nav_contact", href: "/contact" },
  { labelKey: "nav_about", href: "/about" },
];

const availableLanguages: Language[] = ["en", "am"];

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHomepage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const { language, setLanguage, t } = useLanguage();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close language dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isTransparent = isHomepage && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? "bg-transparent border-transparent"
            : "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-6 py-3">
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src={logo}
              alt="Oasis ENT Center"
              className={`h-16 w-auto transition-all duration-300 ${
                isTransparent ? "brightness-0 invert" : ""
              }`}
              width={260}
              height={64}
            />
          </Link>

          <div className="flex-1" />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {mainNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    isTransparent
                      ? isActive
                        ? "bg-white/15 text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                      : isActive
                        ? "bg-[#318BB9]/10 text-[#318BB9]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5">
            {/* Language Switcher */}
            <div className="relative" ref={langDropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`group relative flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-all duration-200 ${
                  isTransparent
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
                aria-label={t("language")}
                id="language-switcher"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {languageLabels[language]}
                </span>
              </button>

              {/* Language dropdown */}
              {langDropdownOpen && (
                <div
                  className="absolute right-0 top-full mt-2 min-w-[160px] overflow-hidden rounded-xl border border-gray-200 bg-white/95 backdrop-blur-xl shadow-xl shadow-gray-200/50 p-1 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
                >
                  {availableLanguages.map((lang) => {
                    const isSelected = language === lang;
                    return (
                      <button
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setLangDropdownOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                          isSelected
                            ? "bg-[#318BB9]/10 text-[#318BB9]"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-current/10 text-xs font-bold">
                          {languageLabels[lang]}
                        </span>
                        <span className="flex-1 text-left">
                          {languageNames[lang]}
                        </span>
                        {isSelected && (
                          <Check className="h-4 w-4 text-[#84BE53]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Appointment button */}
            <Link
              to="/request-appointment"
              className={`hidden items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all sm:inline-flex ${
                isTransparent
                  ? "bg-[#84BE53] text-white hover:bg-[#6fa043]"
                  : "bg-[#84BE53] text-white hover:bg-[#6fa043] shadow-sm"
              }`}
            >
              <CalendarCheck className="h-4 w-4" />
              {t("nav_appointment")}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors xl:hidden ${
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <span className="font-serif text-lg font-bold text-gray-900">
                {t("nav_menu")}
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-gray-100"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <nav className="space-y-1 p-4">
              {mainNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#318BB9]/10 text-[#318BB9]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                );
              })}

              {/* Mobile language controls */}
              <div className="mt-4 border-t border-gray-100 pt-4">
                <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {t("language")}
                </p>
                <div className="flex gap-2 px-4">
                  {availableLanguages.map((lang) => {
                    const isSelected = language === lang;
                    return (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                          isSelected
                            ? "bg-[#318BB9] text-white shadow-sm"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {languageLabels[lang]}
                        <span className="text-xs opacity-70">
                          {languageNames[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4">
                <Link
                  to="/request-appointment"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#84BE53] px-5 py-3 text-sm font-semibold text-white"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {t("nav_book_appointment")}
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Spacer for non-homepage pages where header is fixed */}
      {!isHomepage && <div className="h-[76px]" />}
    </>
  );
}
