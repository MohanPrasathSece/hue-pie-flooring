import nodemailer from "nodemailer";

interface ApiRequest {
  method?: string;
  body?: Record<string, unknown>;
}

interface ApiResponse {
  status: (code: number) => { json: (data: unknown) => void };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = req.body || {};
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  const location = String(body.location || "").trim();
  const vertical = String(body.vertical || "Flooring Solutions").trim();
  const category = String(body.category || "General").trim();
  const visitPreference = String(body.visitPreference || "Flexible").trim();
  const requirements = String(body.requirements || "").trim();
  const sourceWebsite = String(body.sourceWebsite || "Flooring Solutions by Hue & Pie").trim();
  const selectedDesigns = Array.isArray(body.selectedDesigns)
    ? body.selectedDesigns.map(String).filter(Boolean)
    : [];

  if (!name || !phone) {
    return res.status(400).json({ ok: false, error: "Name and phone number are required." });
  }

  const smtpUser = process.env.SMTP_USER || "praveengorla150@gmail.com";
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpSecure = (process.env.SMTP_SECURE || "true") === "true";
  const smtpTo = process.env.SMTP_TO || "praveengorla150@gmail.com";

  if (!smtpPass) {
    return res.status(503).json({
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      error:
        "SMTP credentials (SMTP_PASS) are not yet configured on the server. Please contact us directly by phone/WhatsApp or add SMTP_PASS in environment variables.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || `"Hue & Pie" <${smtpUser}>`,
      to: smtpTo,
      replyTo: email || undefined,
      subject: `[Hue & Pie - ${vertical}] Enquiry from ${name} (${phone})`,
      text: [
        `Source Website: ${sourceWebsite}`,
        `Service Category: ${vertical}`,
        `Selected Category: ${category}`,
        `Selected Designs: ${selectedDesigns.join(", ") || "None selected"}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Location: ${location || "Not provided"}`,
        `Preferred Site Visit: ${visitPreference}`,
        `Requirements: ${requirements || "None"}`,
      ].join("\n"),
    });

    return res.status(200).json({ ok: true, messageId: info.messageId });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : "Failed to dispatch SMTP email.",
    });
  }
}
