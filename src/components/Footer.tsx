import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ALL_VERTICALS, ECOSYSTEM_URLS, HUE_PIE_CONTACT } from "@/lib/ecosystem";
import type { PageView } from "./Header";

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#664465] text-[#FFFDE8] py-14 border-t border-[#FFFDE8]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <div>
          <a
            href={ECOSYSTEM_URLS.mainPortfolio}
            className="inline-flex flex-col items-start mb-3 group"
          >
            <span className="font-serif text-2xl font-normal text-[#FFFDE8] group-hover:text-[#C9A97A] transition-colors">
              Hue &amp; Pie
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#C9A97A] font-medium">
              Flooring Solutions
            </span>
          </a>
          <p className="text-sm text-[#FFFDE8]/80 leading-relaxed">
            Dedicated flooring solutions studio by Hue &amp; Pie for wooden-look, stone-look,
            marble-look, and tile floor planning.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#C9A97A] mb-3">
            Navigation
          </h4>
          <ul className="text-sm text-[#FFFDE8]/85 space-y-2">
            <li>
              <button type="button" onClick={() => onNavigate("home")} className="hover:text-[#C9A97A] cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("explore")} className="hover:text-[#C9A97A] cursor-pointer">
                Explore Flooring Finishes
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("about")} className="hover:text-[#C9A97A] cursor-pointer">
                About Hue &amp; Pie
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("contact")} className="hover:text-[#C9A97A] cursor-pointer">
                Request an Enquiry
              </button>
            </li>
            <li>
              <a href={ECOSYSTEM_URLS.mainPortfolio} className="hover:text-[#C9A97A] inline-flex items-center gap-1">
                <span>Main Portfolio Website</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#C9A97A] mb-3">
            Our Specialised Studios
          </h4>
          <ul className="text-sm text-[#FFFDE8]/85 space-y-2">
            {ALL_VERTICALS.map((v) => (
              <li key={v.id}>
                <a
                  href={v.href}
                  target={v.id === "flooring" ? undefined : "_blank"}
                  rel={v.id === "flooring" ? undefined : "noopener noreferrer"}
                  className="hover:text-[#C9A97A] inline-flex items-center gap-1.5"
                >
                  <span>{v.title}</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#C9A97A] mb-3">
            Verified Contact
          </h4>
          <div className="text-sm text-[#FFFDE8]/85 space-y-2.5">
            <a href={HUE_PIE_CONTACT.telHref} className="flex items-center gap-2 hover:text-[#C9A97A]">
              <Phone className="w-4 h-4 text-[#C9A97A] shrink-0" />
              <span>{HUE_PIE_CONTACT.phoneDisplay}</span>
            </a>
            <a href={HUE_PIE_CONTACT.mailtoHref()} className="flex items-center gap-2 hover:text-[#C9A97A] break-all">
              <Mail className="w-4 h-4 text-[#C9A97A] shrink-0" />
              <span>{HUE_PIE_CONTACT.email}</span>
            </a>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C9A97A] shrink-0 mt-1" />
              <span className="leading-relaxed">{HUE_PIE_CONTACT.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-[#FFFDE8]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFFDE8]/75 gap-2">
        <span>&copy; {new Date().getFullYear()} Hue &amp; Pie. All rights reserved.</span>
        <span>Flooring Studio &bull; Interiors, Your Way.</span>
      </div>
    </footer>
  );
}
