import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import nodemailer from "nodemailer";

function smtpDevMiddlewarePlugin(envVars: Record<string, string>): Plugin {
  return {
    name: "hue-pie-smtp-dev-api",
    configureServer(server) {
      server.middlewares.use("/api/enquiry", async (req, res, next) => {
        if (req.method !== "POST") {
          next();
          return;
        }
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");

          const smtpUser = envVars.SMTP_USER || process.env.SMTP_USER || "praveengorla150@gmail.com";
          const smtpPass = envVars.SMTP_PASS || process.env.SMTP_PASS;
          const smtpHost = envVars.SMTP_HOST || process.env.SMTP_HOST || "smtp.gmail.com";
          const smtpPort = Number(envVars.SMTP_PORT || process.env.SMTP_PORT || "465");
          const smtpSecure = (envVars.SMTP_SECURE || process.env.SMTP_SECURE || "true") === "true";
          const smtpTo = envVars.SMTP_TO || process.env.SMTP_TO || "praveengorla150@gmail.com";

          if (!body?.name?.trim() || !body?.phone?.trim()) {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false, error: "Name and phone number are required." }));
            return;
          }

          if (!smtpPass) {
            res.statusCode = 503;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                ok: false,
                code: "SMTP_NOT_CONFIGURED",
                error:
                  "SMTP credentials (SMTP_PASS) are not yet configured on this server. Please contact us directly by phone/WhatsApp or add SMTP_PASS in .env.",
              }),
            );
            return;
          }

          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpSecure,
            auth: { user: smtpUser, pass: smtpPass },
          });

          const selectedList = Array.isArray(body.selectedDesigns)
            ? body.selectedDesigns.join(", ")
            : "None selected";

          const info = await transporter.sendMail({
            from: envVars.SMTP_FROM || `"Hue & Pie Website" <${smtpUser}>`,
            to: smtpTo,
            replyTo: body.email || undefined,
            subject: `[Hue & Pie - ${body.vertical || "Enquiry"}] ${body.name} (${body.phone})`,
            text: [
              `Source Website: ${body.sourceWebsite || "Hue & Pie Studio"}`,
              `Service Category: ${body.vertical || ""}`,
              `Selected Category: ${body.category || "General"}`,
              `Selected Designs: ${selectedList}`,
              `Customer Name: ${body.name}`,
              `Phone: ${body.phone}`,
              `Email: ${body.email || "Not provided"}`,
              `Location: ${body.location || "Not provided"}`,
              `Preferred Site Visit: ${body.visitPreference || "Flexible"}`,
              `Requirements: ${body.requirements || "None"}`,
            ].join("\n"),
          });

          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: true, messageId: info.messageId }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              ok: false,
              error: err instanceof Error ? err.message : "Failed to send SMTP email.",
            }),
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const envVars = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss(), smtpDevMiddlewarePlugin(envVars)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
