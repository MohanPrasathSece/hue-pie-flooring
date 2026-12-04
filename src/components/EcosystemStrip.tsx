import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ALL_VERTICALS, ECOSYSTEM_URLS } from "@/lib/ecosystem";

export function EcosystemStrip() {
  return (
    <section className="py-14 sm:py-16 bg-[#F3ECDD]/65 border-t border-[#E3D9C6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#664465] block mb-1.5">
              Connected Hue &amp; Pie Services
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#2B2230]">
              Explore More from Hue &amp; Pie
            </h2>
          </div>
          <a
            href={ECOSYSTEM_URLS.mainPortfolio}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#664465] hover:underline"
          >
            <span>Visit Hue &amp; Pie Main Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALL_VERTICALS.map((v) => {
            const isCurrent = v.id === "flooring";
            return (
              <a
                key={v.id}
                href={v.href}
                target={isCurrent ? undefined : "_blank"}
                rel={isCurrent ? undefined : "noopener noreferrer"}
                className={`p-5 rounded-[20px] border transition-all flex items-center justify-between ${
                  isCurrent
                    ? "bg-[#664465] text-[#FFFDE8] border-[#664465]"
                    : "bg-[#FFFDE8] text-[#2B2230] border-[#E3D9C6] hover:border-[#664465] hover:shadow-md"
                }`}
              >
                <div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider block mb-0.5 ${
                      isCurrent ? "text-[#C9A97A]" : "text-[#664465]"
                    }`}
                  >
                    {isCurrent ? "Current Platform" : "Specialist Website"}
                  </span>
                  <span className="font-serif text-lg font-medium">{v.title}</span>
                </div>
                <ExternalLink
                  className={`w-4 h-4 ${isCurrent ? "text-[#C9A97A]" : "text-[#664465]"}`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
