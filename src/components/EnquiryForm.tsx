import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageSquare, Phone, Send, X } from "lucide-react";
import { HUE_PIE_CONTACT, submitVerticalEnquiry } from "@/lib/ecosystem";
import type { FlooringDesignConcept } from "@/data/floorings";

interface EnquiryFormProps {
  selectedDesigns: FlooringDesignConcept[];
  onRemoveDesign: (slug: string) => void;
  activeCategoryLabel?: string;
}

export function EnquiryForm({
  selectedDesigns,
  onRemoveDesign,
  activeCategoryLabel = "Flooring Solutions",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [roomsAndArea, setRoomsAndArea] = useState("");
  const [visitPreference, setVisitPreference] = useState("Site Visit Requested — Flexible Dates");
  const [requirements, setRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedNames = selectedDesigns.map((d) => `${d.name} (${d.categoryName})`);

  const combinedRequirements = [
    roomsAndArea ? `Rooms / Approx. Area: ${roomsAndArea}` : "",
    requirements,
  ]
    .filter(Boolean)
    .join(" | ");

  const whatsappText = `Hi Hue & Pie (Flooring Solutions), I would like to request a quote / site visit.\nName: ${name || "Not provided"}\nPhone: ${phone || "Not provided"}\nLocation: ${location || "Not provided"}\nRooms / Area: ${roomsAndArea || "Not specified"}\nSelected Finishes: ${selectedNames.join(", ") || "General flooring consultation"}\nVisit Preference: ${visitPreference}\nNotes: ${requirements || "None"}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await submitVerticalEnquiry({
        name,
        phone,
        email,
        location,
        vertical: "Flooring Solutions",
        category: activeCategoryLabel,
        selectedDesigns: selectedNames,
        visitPreference,
        requirements: combinedRequirements,
        sourceWebsite: "Flooring Solutions by Hue & Pie",
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setErrorMsg(res.error || "Could not send enquiry via SMTP right now.");
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error submitting enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 sm:p-10 rounded-[28px] bg-[#FFFDE8] border border-[#E3D9C6] shadow-xl text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#EFE6EE] flex items-center justify-center text-[#664465]">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2B2230]">Flooring Enquiry Sent</h3>
        <p className="text-sm text-[#6B5F6B] max-w-md mx-auto leading-relaxed">
          Thank you, <strong>{name}</strong>. Your Flooring Solutions enquiry has been sent to{" "}
          <strong>{HUE_PIE_CONTACT.email}</strong>. Our team will contact you at{" "}
          <strong>{phone}</strong> to arrange a site visit.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 rounded-full bg-[#F3ECDD] text-[#664465] text-xs font-semibold cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-10 rounded-[28px] bg-[#FFFDE8] border border-[#E3D9C6] shadow-xl space-y-5"
    >
      <div>
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#664465] block mb-1">
          Flooring Solutions &bull; Area &amp; Quotation Request
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2B2230]">
          Share Your Flooring Scope
        </h3>
      </div>

      {/* Selected Designs List */}
      <div className="p-4 rounded-2xl bg-[#F3ECDD]/70 border border-[#E3D9C6]">
        <div className="text-xs font-bold uppercase tracking-wider text-[#664465] mb-2">
          Selected Flooring Styles ({selectedDesigns.length})
        </div>
        {selectedDesigns.length === 0 ? (
          <p className="text-xs text-[#6B5F6B]">
            No specific flooring styles selected yet. Select finishes from the gallery or submit your room details below.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedDesigns.map((d) => (
              <span
                key={d.slug}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E3D9C6] text-xs font-medium text-[#2B2230]"
              >
                <span>{d.name}</span>
                <button
                  type="button"
                  onClick={() => onRemoveDesign(d.slug)}
                  aria-label={`Remove ${d.name}`}
                  className="text-[#6B5F6B] hover:text-red-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs space-y-2">
          <div className="flex items-start gap-2 font-semibold">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
          <div className="flex flex-wrap gap-2 pl-6">
            <a
              href={HUE_PIE_CONTACT.whatsappHref(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] text-white font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Enquiry
            </a>
            <a
              href={HUE_PIE_CONTACT.telHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#664465] text-white font-semibold"
            >
              <Phone className="w-3.5 h-3.5" /> Call {HUE_PIE_CONTACT.phoneDisplay}
            </a>
            <a
              href={HUE_PIE_CONTACT.mailtoHref("Flooring Solutions Enquiry")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-red-200 text-red-900 font-semibold"
            >
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
            Customer Name *
          </label>
          <input
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
            Email (Optional)
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
            Project Location *
          </label>
          <input
            type="text"
            required
            placeholder="Area & City (e.g. SR Nagar, Hyderabad)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
            Rooms or Area to Work On
          </label>
          <input
            type="text"
            value={roomsAndArea}
            onChange={(e) => setRoomsAndArea(e.target.value)}
            placeholder="e.g. Living Room + 2 Bedrooms (~800 sq.ft)"
            className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
            Preferred Site Visit Details
          </label>
          <input
            type="text"
            value={visitPreference}
            onChange={(e) => setVisitPreference(e.target.value)}
            placeholder="Preferred day/time for site visit"
            className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5F6B]">
          Additional Requirements
        </label>
        <textarea
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Subfloor status, existing tile overlay vs new floor, preferred tones..."
          className="w-full px-4 py-2.5 rounded-2xl border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-plum w-full py-3.5 text-sm disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Flooring Enquiry</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
