import { useState, useEffect } from "react";
import { Menu, X, BookmarkCheck, ArrowUpRight, ExternalLink } from "lucide-react";
import { ECOSYSTEM_URLS } from "@/lib/ecosystem";

export type PageView = "home" | "explore" | "detail" | "about" | "contact";

interface HeaderProps {
  activeView: PageView;
  onNavigate: (view: PageView) => void;
  selectedCount: number;
  onOpenEnquiryModal: () => void;
}

export function Header({
  activeView,
  onNavigate,
  selectedCount,
  onOpenEnquiryModal,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems: { label: string; view: PageView }[] = [
    { label: "Home", view: "home" },
    { label: "Explore Designs", view: "explore" },
    { label: "About", view: "about" },
    { label: "Contact", view: "contact" },
  ];

  const handleNav = (view: PageView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#664465]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#FFFDE8]/10"
          : "bg-[#664465]/90 backdrop-blur-sm py-3.5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href={ECOSYSTEM_URLS.mainPortfolio}
          className="group flex flex-col items-start"
          title="Visit Hue & Pie Main Portfolio Website"
        >
          <span className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-[#FFFDE8] group-hover:text-[#C9A97A] transition-colors leading-none flex items-center gap-1.5">
            <span>Hue &amp; Pie</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </span>
          <span className="text-[10px] tracking-[0.16em] uppercase text-[#C9A97A] font-semibold mt-1">
            Flooring Solutions
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active =
              activeView === item.view || (item.view === "explore" && activeView === "detail");
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`text-sm tracking-wide transition-colors py-1 cursor-pointer ${
                  active
                    ? "text-white font-bold border-b-2 border-[#C9A97A]"
                    : "text-white/90 hover:text-[#FFFDE8] font-medium"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenEnquiryModal}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <BookmarkCheck className="w-3.5 h-3.5 text-[#C9A97A]" />
            <span className="hidden sm:inline">Selected</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#C9A97A] text-[#2B2230] text-[10px] font-bold leading-none">
              {selectedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenEnquiryModal}
            className="hidden sm:inline-flex btn-gold-cta px-4 sm:px-5 py-2.5 text-xs font-bold"
          >
            <span>Request an Enquiry</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden w-10 h-10 rounded-full border border-[#FFFDE8]/30 bg-[#FFFDE8]/10 text-[#FFFDE8] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#664465] border-t border-white/15 px-5 py-6 space-y-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className="text-left font-serif text-xl text-[#FFFDE8] py-2 border-b border-white/10 flex items-center justify-between cursor-pointer"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C9A97A]" />
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnquiryModal();
            }}
            className="btn-gold-cta w-full py-3.5 text-sm font-bold"
          >
            <span>Request an Enquiry ({selectedCount} selected)</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
