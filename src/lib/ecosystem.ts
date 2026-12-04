export const HUE_PIE_CONTACT = {
  brandName: "Hue & Pie",
  tagline: "Interiors, Your Way.",
  email: "praveengorla150@gmail.com",
  phoneDisplay: "+91 86391 91907",
  phoneRaw: "+918639191907",
  whatsappNumber: "918639191907",
  address: "302N, Sai Sadan Apartments, Sidharth Nagar, SR Nagar, Hyderabad, Telangana 500038, India",
  telHref: "tel:+918639191907",
  mailtoHref: (subject?: string) =>
    `mailto:praveengorla150@gmail.com${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`,
  whatsappHref: (text: string) =>
    `https://wa.me/918639191907?text=${encodeURIComponent(text)}`,
} as const;

export const ECOSYSTEM_URLS = {
  mainPortfolio: import.meta.env.VITE_MAIN_PORTFOLIO_URL || "https://hue-and-pie.vercel.app",
  wallConcepts: import.meta.env.VITE_WALL_CONCEPTS_URL || "https://hue-and-pie-wall-revamp.vercel.app",
  ceilingConcepts: import.meta.env.VITE_CEILING_CONCEPTS_URL || "https://hue-pie-ceiling.vercel.app",
  flooringConcepts: import.meta.env.VITE_FLOORING_CONCEPTS_URL || "https://hue-pie-flooring.vercel.app",
  mirrorConcepts: import.meta.env.VITE_MIRROR_CONCEPTS_URL || "https://hue-pie-mirroring.vercel.app",
} as const;

export const ALL_VERTICALS = [
  { id: "wall", title: "Wall Design", href: ECOSYSTEM_URLS.wallConcepts },
  { id: "ceiling", title: "Ceiling Design", href: ECOSYSTEM_URLS.ceilingConcepts },
  { id: "flooring", title: "Flooring Solutions", href: ECOSYSTEM_URLS.flooringConcepts },
  { id: "mirror", title: "Mirror Design", href: ECOSYSTEM_URLS.mirrorConcepts },
] as const;

export interface VerticalEnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  location: string;
  vertical: string;
  category?: string;
  selectedDesigns: string[];
  visitPreference: string;
  requirements: string;
  sourceWebsite: string;
}

export async function submitVerticalEnquiry(
  payload: VerticalEnquiryPayload,
): Promise<{ ok: boolean; error?: string; messageId?: string }> {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
    messageId?: string;
  };
  if (!response.ok || !data.ok) {
    return {
      ok: false,
      error:
        data.error ||
        "Could not send enquiry via SMTP right now. Please contact us directly by phone or WhatsApp.",
    };
  }
  return { ok: true, messageId: data.messageId };
}
