import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Compass,
  Layers,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  X,
} from "lucide-react";
import { Header, type PageView } from "./components/Header";
import { Footer } from "./components/Footer";
import { EcosystemStrip } from "./components/EcosystemStrip";
import { EnquiryForm } from "./components/EnquiryForm";
import {
  FLOORING_CATEGORIES,
  FLOORING_DESIGNS,
  FLOORING_MATERIAL_NOTES,
  type FlooringDesignConcept,
} from "./data/floorings";
import { HUE_PIE_CONTACT } from "./lib/ecosystem";
import flooringHeroImg from "./assets/flooring-hero.jpg";

export default function App() {
  const [activeView, setActiveView] = useState<PageView>("home");
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>("all");
  const [selectedSurfaceFilter, setSelectedSurfaceFilter] = useState<string>("all");
  const [selectedDesignSlug, setSelectedDesignSlug] = useState<string>(FLOORING_DESIGNS[0].slug);
  const [favouriteSlugs, setFavouriteSlugs] = useState<string[]>([]);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash;
      if (h.startsWith("#/explore")) {
        const cat = h.replace("#/explore/", "").replace("#/explore", "");
        setSelectedCategorySlug(cat || "all");
        setActiveView("explore");
      } else if (h.startsWith("#/design/")) {
        setSelectedDesignSlug(h.replace("#/design/", ""));
        setActiveView("detail");
      } else if (h === "#/about") {
        setActiveView("about");
      } else if (h === "#/contact") {
        setActiveView("contact");
      } else {
        setActiveView("home");
      }
      window.scrollTo(0, 0);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const navigate = (view: PageView, param?: string) => {
    if (view === "home") {
      window.location.hash = "";
      setActiveView("home");
    } else if (view === "explore") {
      const cat = param || "all";
      setSelectedCategorySlug(cat);
      window.location.hash = cat === "all" ? "#/explore" : `#/explore/${cat}`;
      setActiveView("explore");
    } else if (view === "detail" && param) {
      setSelectedDesignSlug(param);
      window.location.hash = `#/design/${param}`;
      setActiveView("detail");
    } else if (view === "about") {
      window.location.hash = "#/about";
      setActiveView("about");
    } else if (view === "contact") {
      window.location.hash = "#/contact";
      setActiveView("contact");
    }
    window.scrollTo(0, 0);
  };

  const toggleFavourite = (slug: string) => {
    setFavouriteSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const addAndEnquire = (slug: string) => {
    setFavouriteSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
    setEnquiryModalOpen(true);
  };

  const selectedDesigns = FLOORING_DESIGNS.filter((d) => favouriteSlugs.includes(d.slug));
  const currentDesign =
    FLOORING_DESIGNS.find((d) => d.slug === selectedDesignSlug) || FLOORING_DESIGNS[0];
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [selectedDesignSlug]);

  const surfaceFamilies = ["all", ...Array.from(new Set(FLOORING_DESIGNS.map((d) => d.surfaceFamily)))];

  const filteredDesigns = FLOORING_DESIGNS.filter((d) => {
    const matchCat = selectedCategorySlug === "all" || d.categorySlug === selectedCategorySlug;
    const matchSurf = selectedSurfaceFilter === "all" || d.surfaceFamily === selectedSurfaceFilter;
    return matchCat && matchSurf;
  });

  const activeCategoryObj = FLOORING_CATEGORIES.find((c) => c.slug === selectedCategorySlug);

  return (
    <div className="min-h-screen bg-[#FFFDE8] text-[#2B2230] flex flex-col">
      <Header
        activeView={activeView}
        onNavigate={(v) => navigate(v)}
        selectedCount={favouriteSlugs.length}
        onOpenEnquiryModal={() => setEnquiryModalOpen(true)}
      />

      <main className="flex-1 pt-16 sm:pt-[70px]">
        {/* ================= HOME VIEW (Split Editorial Showcase Layout) ================= */}
        {activeView === "home" && (
          <>
            <section className="py-12 sm:py-18 lg:py-22 bg-[#FFFDE8] border-b border-[#E3D9C6]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE6EE] text-[#664465] text-xs font-semibold uppercase tracking-[0.16em] mb-5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B4E]" />
                    Flooring Solutions by Hue &amp; Pie
                  </span>
                  <h1 className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-normal text-[#2B2230] leading-[1.12] tracking-tight mb-5">
                    Grounded Surfaces,{" "}
                    <em className="text-[#664465] not-italic font-medium">
                      Warmth Underfoot.
                    </em>
                  </h1>
                  <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed mb-8 max-w-xl">
                    Explore wooden-look planks, tile surfaces, marble-look finishes, and natural
                    stone-inspired flooring options curated to pair with your Hue &amp; Pie walls
                    and furnishings.
                  </p>
                  <div className="flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => setEnquiryModalOpen(true)}
                      className="btn-gold-cta px-6 sm:px-7 py-3.5 text-sm font-bold"
                    >
                      <span>Request an Enquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("explore", "all")}
                      className="btn-plum px-6 sm:px-7 py-3.5 text-sm"
                    >
                      <span>Explore Flooring Finishes</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-[28px] overflow-hidden border border-[#E3D9C6] shadow-2xl aspect-[4/3] bg-[#F3ECDD]">
                    <img
                      src={flooringHeroImg}
                      alt="Hue & Pie Flooring Solutions warm wood-look interior"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Surface Family Selector Strip */}
            <section className="py-12 sm:py-16 bg-[#F3ECDD]/55 border-b border-[#E3D9C6]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#664465] block mb-1.5">
                      Proposed Category Range &bull; Final Catalogue Pending Confirmation
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B2230]">
                      Explore Flooring Finishes
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate("explore", "all")}
                    className="text-xs font-bold text-[#664465] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>View All 8 Categories</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {FLOORING_CATEGORIES.map((cat) => (
                    <div
                      key={cat.slug}
                      onClick={() => navigate("explore", cat.slug)}
                      className="group cursor-pointer rounded-[22px] overflow-hidden bg-[#FFFDE8] border border-[#E3D9C6] hover:border-[#664465] shadow-2xs hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#F3ECDD]">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="p-4 sm:p-5 flex items-center justify-between gap-2">
                        <h3 className="font-serif text-lg text-[#2B2230] group-hover:text-[#664465] transition-colors">
                          {cat.name}
                        </h3>
                        <ArrowRight className="w-4 h-4 text-[#664465] shrink-0" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Flooring Designs */}
            <section className="py-16 sm:py-22 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#664465] block mb-2">
                  Illustrative Surface Finishes
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B2230] mb-2">
                  Featured Flooring Inspiration
                </h2>
                <p className="text-sm sm:text-base text-[#6B5F6B]">
                  Select one or multiple surface options below and share the rooms or approximate
                  area you want to revamp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {FLOORING_DESIGNS.slice(0, 3).map((design) => (
                  <DesignCard
                    key={design.slug}
                    design={design}
                    isSaved={favouriteSlugs.includes(design.slug)}
                    onToggleSave={() => toggleFavourite(design.slug)}
                    onOpenDetail={() => navigate("detail", design.slug)}
                  />
                ))}
              </div>
            </section>

            {/* Materials & Site Checks */}
            <section className="py-14 sm:py-18 bg-[#F3ECDD]/45 border-y border-[#E3D9C6]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {FLOORING_MATERIAL_NOTES.map((m) => (
                  <div
                    key={m.title}
                    className="p-6 rounded-[22px] bg-[#FFFDE8] border border-[#E3D9C6]"
                  >
                    <Layers className="w-6 h-6 text-[#664465] mb-3" />
                    <h3 className="font-serif text-xl text-[#2B2230] mb-2">{m.title}</h3>
                    <p className="text-sm text-[#6B5F6B] leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* How It Works & Why Choose Hue & Pie */}
            <section className="py-16 sm:py-20 bg-[#664465] text-[#FFFDE8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A97A] block mb-2">
                    Simple Process
                  </span>
                  <h2 className="font-serif text-3xl font-normal mb-6">How It Works</h2>
                  <ol className="space-y-3 text-sm text-[#FFFDE8]/85">
                    {[
                      "Explore Flooring Finishes across wood, tile, marble, and stone looks",
                      "Select favourite surface directions for your rooms",
                      "Share your rooms, approximate area, and project location",
                      "Meet our team at site for surface inspection and swatch review",
                      "Receive a customised flooring quotation",
                    ].map((step, i) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#C9A97A] text-[#2B2230] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A97A] block mb-2">
                    Why Choose Hue &amp; Pie
                  </span>
                  <h2 className="font-serif text-3xl font-normal mb-6">
                    Surfaces Coordinated With Your Whole Home
                  </h2>
                  <ul className="space-y-3 text-sm text-[#FFFDE8]/85">
                    {[
                      "Floor finishes matched directly with wall, ceiling, and mirror design",
                      "Site visits to verify subfloor condition and room levels before quoting",
                      "Guidance tailored around home foot-traffic, maintenance, and budget",
                      "Personalised consultation directly with our Hyderabad studio",
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#C9A97A] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Final Enquiry Form */}
            <section className="py-16 sm:py-22 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <EnquiryForm
                selectedDesigns={selectedDesigns}
                onRemoveDesign={(slug) => toggleFavourite(slug)}
              />
            </section>
          </>
        )}

        {/* ================= EXPLORE VIEW ================= */}
        {activeView === "explore" && (
          <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => navigate("home")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E3D9C6] text-xs font-semibold text-[#664465] mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Flooring Home</span>
            </button>

            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#2B2230] mb-3">
              {activeCategoryObj ? activeCategoryObj.name : "Explore Flooring Finishes"}
            </h1>
            <p className="text-sm sm:text-base text-[#6B5F6B] max-w-2xl mb-4">
              {activeCategoryObj
                ? activeCategoryObj.summary
                : "Browse sample flooring options by room or look. Select one or multiple finishes to include in your site-visit enquiry."}
            </p>
            <div className="inline-block px-3 py-1 rounded-full bg-[#EFE6EE] text-[#664465] text-[11px] font-semibold mb-6">
              Illustrative Sample Finishes &bull; Physical Samples Confirmed on Consultation
            </div>

            {/* Category & Surface Filter Bars */}
            <div className="space-y-3 mb-8">
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => navigate("explore", "all")}
                  className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                    selectedCategorySlug === "all"
                      ? "bg-[#664465] text-white"
                      : "bg-white border border-[#E3D9C6] text-[#2B2230]"
                  }`}
                >
                  All Categories
                </button>
                {FLOORING_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => navigate("explore", cat.slug)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                      selectedCategorySlug === cat.slug
                        ? "bg-[#664465] text-white"
                        : "bg-white border border-[#E3D9C6] text-[#2B2230]"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {surfaceFamilies.map((sf) => (
                  <button
                    key={sf}
                    type="button"
                    onClick={() => setSelectedSurfaceFilter(sf)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer ${
                      selectedSurfaceFilter === sf
                        ? "bg-[#C9A97A] text-[#2B2230]"
                        : "bg-[#F3ECDD] text-[#6B5F6B]"
                    }`}
                  >
                    {sf === "all" ? "All Surface Families" : sf}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDesigns.map((design) => (
                <DesignCard
                  key={design.slug}
                  design={design}
                  isSaved={favouriteSlugs.includes(design.slug)}
                  onToggleSave={() => toggleFavourite(design.slug)}
                  onOpenDetail={() => navigate("detail", design.slug)}
                />
              ))}
            </div>
          </section>
        )}

        {/* ================= INDIVIDUAL DETAIL VIEW ================= */}
        {activeView === "detail" && (
          <section className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <button
                type="button"
                onClick={() => navigate("explore", currentDesign.categorySlug)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E3D9C6] text-xs font-semibold text-[#664465] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to {currentDesign.categoryName}</span>
              </button>
              <span className="px-3 py-1 rounded-full bg-[#EFE6EE] text-[#664465] text-xs font-semibold">
                Sample Design &bull; Specs Confirmed After Site Assessment
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-7 space-y-4">
                <div className="aspect-[4/3] rounded-[28px] overflow-hidden bg-[#F3ECDD] border border-[#E3D9C6] shadow-md">
                  <img
                    src={currentDesign.gallery[activeGalleryIdx] || currentDesign.image}
                    alt={currentDesign.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {currentDesign.gallery.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto no-scrollbar">
                    {currentDesign.gallery.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveGalleryIdx(i)}
                        className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer ${
                          activeGalleryIdx === i ? "border-[#664465]" : "border-[#E3D9C6] opacity-70"
                        }`}
                      >
                        <img src={img} alt="Gallery preview" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E3D9C6] shadow-xl space-y-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EFE6EE] text-[#664465] text-xs font-semibold">
                    {currentDesign.categoryName} &bull; {currentDesign.surfaceFamily}
                  </span>
                  <h1 className="font-serif text-2xl sm:text-4xl font-normal text-[#2B2230]">
                    {currentDesign.name}
                  </h1>
                  <p className="text-sm text-[#6B5F6B] leading-relaxed">
                    {currentDesign.description}
                  </p>

                  <div className="space-y-3 p-4 rounded-2xl bg-[#FFFDE8] border border-[#E3D9C6] text-xs">
                    <div>
                      <span className="font-bold text-[#664465] uppercase tracking-wider block">
                        Material Guidance
                      </span>
                      <span className="text-[#2B2230]">{currentDesign.materialNote}</span>
                    </div>
                    <div className="pt-2 border-t border-[#E3D9C6]">
                      <span className="font-bold text-[#664465] uppercase tracking-wider block">
                        Finish Direction
                      </span>
                      <span className="text-[#2B2230]">{currentDesign.finishNote}</span>
                    </div>
                    <div className="pt-2 border-t border-[#E3D9C6]">
                      <span className="font-bold text-[#664465] uppercase tracking-wider block">
                        Pricing
                      </span>
                      <span className="text-[#2B2230] font-semibold">
                        {currentDesign.pricingStatus} (Scoped to your area &amp; subfloor)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => addAndEnquire(currentDesign.slug)}
                      className="btn-plum w-full py-3.5 text-sm"
                    >
                      <span>Request a Quote for This Finish</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavourite(currentDesign.slug)}
                      className={`w-full py-3 rounded-full border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                        favouriteSlugs.includes(currentDesign.slug)
                          ? "bg-[#EFE6EE] border-[#664465] text-[#664465]"
                          : "bg-white border-[#E3D9C6] text-[#2B2230]"
                      }`}
                    >
                      {favouriteSlugs.includes(currentDesign.slug) ? (
                        <>
                          <BookmarkCheck className="w-4 h-4" />
                          <span>Saved in Enquiry List</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-4 h-4" />
                          <span>Add to Enquiry List</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-[#E3D9C6]">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2230] mb-6">
                Related Flooring Designs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {FLOORING_DESIGNS.filter((d) => d.slug !== currentDesign.slug)
                  .slice(0, 3)
                  .map((rel) => (
                    <DesignCard
                      key={rel.slug}
                      design={rel}
                      isSaved={favouriteSlugs.includes(rel.slug)}
                      onToggleSave={() => toggleFavourite(rel.slug)}
                      onOpenDetail={() => navigate("detail", rel.slug)}
                    />
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= ABOUT VIEW ================= */}
        {activeView === "about" && (
          <section className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#664465] block">
              About Flooring Solutions &bull; Hue &amp; Pie
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#2B2230]">
              Surface Harmony Across Every Room
            </h1>
            <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed">
              Flooring Solutions by Hue &amp; Pie helps homeowners and commercial spaces choose
              flooring finishes that complement walls, ceilings, furniture, and natural light —
              guided from initial sample discovery through site inspection and quotation.
            </p>
            <div className="p-6 rounded-[24px] bg-[#F3ECDD]/70 border border-[#E3D9C6] space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#664465] shrink-0 mt-1" />
                <span>{HUE_PIE_CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#664465] shrink-0" />
                <a href={HUE_PIE_CONTACT.telHref} className="font-semibold hover:underline">
                  {HUE_PIE_CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#664465] shrink-0" />
                <a href={HUE_PIE_CONTACT.mailtoHref()} className="font-semibold hover:underline">
                  {HUE_PIE_CONTACT.email}
                </a>
              </div>
            </div>
          </section>
        )}

        {/* ================= CONTACT VIEW ================= */}
        {activeView === "contact" && (
          <section className="py-12 sm:py-18 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#664465] block mb-2">
                Flooring Consultation
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B2230]">
                Request a Site Visit &amp; Flooring Quote
              </h1>
            </div>
            <EnquiryForm
              selectedDesigns={selectedDesigns}
              onRemoveDesign={(slug) => toggleFavourite(slug)}
              activeCategoryLabel={activeCategoryObj?.name || "Flooring Solutions"}
            />
          </section>
        )}

        <EcosystemStrip />
      </main>

      <Footer onNavigate={(v) => navigate(v)} />

      {enquiryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl my-8">
            <button
              type="button"
              onClick={() => setEnquiryModalOpen(false)}
              aria-label="Close enquiry modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border border-[#E3D9C6] flex items-center justify-center text-[#2B2230] cursor-pointer shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
            <EnquiryForm
              selectedDesigns={selectedDesigns}
              onRemoveDesign={(slug) => toggleFavourite(slug)}
              activeCategoryLabel={activeCategoryObj?.name || "Flooring Solutions"}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function DesignCard({
  design,
  isSaved,
  onToggleSave,
  onOpenDetail,
}: {
  design: FlooringDesignConcept;
  isSaved: boolean;
  onToggleSave: () => void;
  onOpenDetail: () => void;
}) {
  return (
    <div className="rounded-[24px] overflow-hidden bg-white border border-[#E3D9C6] hover:border-[#664465] shadow-xs hover:shadow-xl transition-all flex flex-col justify-between group">
      <div>
        <div
          onClick={onOpenDetail}
          className="relative aspect-[4/3] overflow-hidden bg-[#F3ECDD] cursor-pointer"
        >
          <img
            src={design.image}
            alt={design.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold">
            {design.surfaceFamily}
          </span>
          <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 text-[#664465] text-[10px] font-semibold">
            Sample Design
          </span>
        </div>

        <div className="p-5">
          <span className="text-[11px] font-semibold text-[#664465] block mb-1">
            {design.categoryName}
          </span>
          <h3
            onClick={onOpenDetail}
            className="font-serif text-xl text-[#2B2230] group-hover:text-[#664465] transition-colors cursor-pointer mb-2"
          >
            {design.name}
          </h3>
          <p className="text-xs text-[#6B5F6B] line-clamp-2 leading-relaxed">
            {design.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-[#E3D9C6]/70 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onToggleSave}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
            isSaved
              ? "bg-[#664465] text-white"
              : "bg-[#F3ECDD] text-[#2B2230] hover:bg-[#EFE6EE]"
          }`}
        >
          {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
          <span>{isSaved ? "Selected" : "Select"}</span>
        </button>

        <button
          type="button"
          onClick={onOpenDetail}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#664465] hover:underline cursor-pointer"
        >
          <span>View Details</span>
          <Compass className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
