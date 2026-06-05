import { useEffect, useState, useCallback } from "react";
import { useLanguage } from "@/hooks/use-language";

export function StickyTabNav() {
  const { t } = useLanguage();

  const tabs = [
    { id: "overview", label: t("tab_overview") },
    { id: "procedures", label: t("tab_procedures") },
    { id: "conditions", label: t("tab_conditions") },
    { id: "doctors", label: t("tab_doctors") },
    { id: "specialties", label: t("tab_specialties") },
    { id: "faq", label: t("tab_faq") },
    { id: "locations", label: t("tab_locations") },
  ];

  const [activeTab, setActiveTab] = useState("overview");
  const [isSticky, setIsSticky] = useState(false);

  const handleScroll = useCallback(() => {
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      const heroBottom = heroEl.getBoundingClientRect().bottom;
      setIsSticky(heroBottom <= 80);
    }

    // Determine active section based on scroll position
    for (let i = tabs.length - 1; i >= 0; i--) {
      const section = document.getElementById(`section-${tabs[i].id}`);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 180) {
          setActiveTab(tabs[i].id);
          break;
        }
      }
    }
  }, [tabs]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) {
      const offset = 140;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`z-40 border-b transition-all duration-300 ${
        isSticky
          ? "sticky top-[76px] bg-white/95 shadow-md backdrop-blur-md border-gray-200"
          : "bg-gray-50 border-gray-100"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="scrollbar-hide flex gap-1 overflow-x-auto py-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`tab-underline whitespace-nowrap px-5 py-3.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "active text-[#318BB9] font-semibold"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
