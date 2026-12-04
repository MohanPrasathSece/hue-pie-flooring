import flooringHeroImg from "@/assets/flooring-hero.jpg";
import flooringLivingImg from "@/assets/flooring-living.jpg";
import flooringBedroomImg from "@/assets/flooring-bedroom.jpg";
import flooringMaterialsImg from "@/assets/flooring-materials.jpg";

export interface FlooringCategory {
  slug: string;
  name: string;
  summary: string;
  image: string;
  isProposedCategory: true;
}

export interface FlooringDesignConcept {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  surfaceFamily: string;
  image: string;
  gallery: string[];
  description: string;
  materialNote: string;
  finishNote: string;
  pricingStatus: "Request a Quote";
  designCode?: string;
  isSamplePlaceholder: true;
}

export const FLOORING_CATEGORIES: FlooringCategory[] = [
  {
    slug: "wooden-look-flooring",
    name: "Wooden-Look Flooring",
    summary: "Proposed category for warm oak, walnut, and herringbone plank-inspired floor looks.",
    image: flooringHeroImg,
    isProposedCategory: true,
  },
  {
    slug: "tile-flooring",
    name: "Tile Flooring",
    summary: "Proposed category featuring large-format, low-grout, and easy-maintenance tile directions.",
    image: flooringLivingImg,
    isProposedCategory: true,
  },
  {
    slug: "marble-look-flooring",
    name: "Marble-Look Flooring",
    summary: "Proposed category inspired by subtle natural stone veining for bright open rooms.",
    image: flooringMaterialsImg,
    isProposedCategory: true,
  },
  {
    slug: "stone-look-flooring",
    name: "Stone-Look Flooring",
    summary: "Proposed category highlighting grounded earthy textures and matte stone tones.",
    image: flooringMaterialsImg,
    isProposedCategory: true,
  },
  {
    slug: "modern-flooring",
    name: "Modern Flooring",
    summary: "Proposed category for seamless neutral surfaces suited to contemporary interiors.",
    image: flooringLivingImg,
    isProposedCategory: true,
  },
  {
    slug: "living-room-flooring",
    name: "Living Room Flooring",
    summary: "Proposed finishes balanced for daily foot traffic, rugs, and natural daylight.",
    image: flooringHeroImg,
    isProposedCategory: true,
  },
  {
    slug: "bedroom-flooring",
    name: "Bedroom Flooring",
    summary: "Proposed calm and warm underfoot surface directions tailored to restful suites.",
    image: flooringBedroomImg,
    isProposedCategory: true,
  },
  {
    slug: "commercial-flooring",
    name: "Commercial Flooring",
    summary: "Proposed durable surface inspirations for studios, showrooms, and workspaces.",
    image: flooringLivingImg,
    isProposedCategory: true,
  },
];

export const FLOORING_DESIGNS: FlooringDesignConcept[] = [
  {
    slug: "warm-oak-plank-finish",
    name: "Warm Natural Oak-Look Flooring",
    categorySlug: "wooden-look-flooring",
    categoryName: "Wooden-Look Flooring",
    surfaceFamily: "Warm Timber Grain",
    image: flooringHeroImg,
    gallery: [flooringHeroImg, flooringBedroomImg],
    description:
      "Illustrative sample direction showcasing warm wood-look grain tones paired with soft cream seating and neutral rugs.",
    materialNote: "Base flooring material options are confirmed with physical samples during your site consultation.",
    finishNote: "Matte satin grain direction selected to balance glare and foot-traffic care.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "seamless-living-tile-finish",
    name: "Seamless Neutral Tile Surface",
    categorySlug: "tile-flooring",
    categoryName: "Tile Flooring",
    surfaceFamily: "Matte & Silk Tile",
    image: flooringLivingImg,
    gallery: [flooringLivingImg, flooringMaterialsImg],
    description:
      "Illustrative large-format tile flooring option reducing visual grout lines to make living areas feel calm and continuous.",
    materialNote: "Tile body, thickness, and subfloor adhesive scope assessed at site.",
    finishNote: "Soft matte finish options recommended based on room lighting and slip requirements.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "veined-marble-look-finish",
    name: "Subtle Veined Marble-Look Surface",
    categorySlug: "marble-look-flooring",
    categoryName: "Marble-Look Flooring",
    surfaceFamily: "Veined Surface",
    image: flooringMaterialsImg,
    gallery: [flooringMaterialsImg, flooringLivingImg],
    description:
      "Illustrative marble-look inspiration combining soft neutral veining with warm linen and brushed brass room accents.",
    materialNote: "Slab/tile format and laying pattern confirmed after room measurements.",
    finishNote: "Honed or softly polished sheen matched to daylight reflections.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "earthy-stone-look-finish",
    name: "Tactile Stone-Look Surface",
    categorySlug: "stone-look-flooring",
    categoryName: "Stone-Look Flooring",
    surfaceFamily: "Matte Stone Texture",
    image: flooringMaterialsImg,
    gallery: [flooringMaterialsImg, flooringHeroImg],
    description:
      "Illustrative travertine and natural stone-look floor direction bringing grounded architectural character to foyers and dining spaces.",
    materialNote: "Surface grading and subfloor leveling evaluated during site visit.",
    finishNote: "Natural tactile matte texture suited to entryways and common areas.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "modern-minimal-floor-finish",
    name: "Continuous Modern Neutral Floor",
    categorySlug: "modern-flooring",
    categoryName: "Modern Flooring",
    surfaceFamily: "Seamless Neutral",
    image: flooringLivingImg,
    gallery: [flooringLivingImg, flooringHeroImg],
    description:
      "Illustrative modern floor finish designed as a quiet visual canvas for furniture, wall panels, and decorative mirrors.",
    materialNote: "Material selection tailored around room usage and budget preference.",
    finishNote: "Uniform warm-neutral tone coordinated with skirting and door frames.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "living-room-social-floor-finish",
    name: "Sunlit Living & Dining Flooring",
    categorySlug: "living-room-flooring",
    categoryName: "Living Room Flooring",
    surfaceFamily: "Warm Timber Grain",
    image: flooringHeroImg,
    gallery: [flooringHeroImg, flooringLivingImg],
    description:
      "Illustrative living room flooring pairing connecting open seating and dining spaces with natural warmth.",
    materialNote: "Subfloor prep and transition trims scoped during the site visit.",
    finishNote: "Easy-clean matte tone chosen for everyday living spaces.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "restful-bedroom-floor-finish",
    name: "Warm Bedroom Underfoot Finish",
    categorySlug: "bedroom-flooring",
    categoryName: "Bedroom Flooring",
    surfaceFamily: "Warm Timber Grain",
    image: flooringBedroomImg,
    gallery: [flooringBedroomImg, flooringHeroImg],
    description:
      "Illustrative bedroom floor finish delivering soft visual warmth beside upholstered beds and wardrobes.",
    materialNote: "Flooring thickness and door-clearance checks verified on site.",
    finishNote: "Muted wood-tone finish harmonised with bedroom textiles.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "commercial-studio-floor-finish",
    name: "Commercial Lounge Surface",
    categorySlug: "commercial-flooring",
    categoryName: "Commercial Flooring",
    surfaceFamily: "Matte & Silk Tile",
    image: flooringLivingImg,
    gallery: [flooringLivingImg, flooringMaterialsImg],
    description:
      "Illustrative commercial flooring approach suitable for reception areas, boutiques, and studios.",
    materialNote: "Traffic-grade surface options recommended after reviewing space requirements.",
    finishNote: "Low-glare architectural finishes suited to sustained daily footfall.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
];

export const FLOORING_MATERIAL_NOTES = [
  {
    title: "Confirmed Swatch Review",
    detail: "Evaluate physical samples under your room's natural and artificial lighting before final selection.",
  },
  {
    title: "Subfloor & Leveling Check",
    detail: "Our site visit inspects existing floor levels, door clearances, and transition strips.",
  },
  {
    title: "Coordinated Room Palette",
    detail: "Match floor tones seamlessly with Hue & Pie wall finishes, skirting, and furnishings.",
  },
];
