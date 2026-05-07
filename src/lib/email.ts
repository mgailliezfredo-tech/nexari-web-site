import { Resend } from "resend";
import type { ContactInput } from "@/lib/validation/contact";

const apiKey = process.env.RESEND_API_KEY;
const toEmail = process.env.CONTACT_TO_EMAIL;

let resendClient: Resend | null = null;

function getClient(): Resend {
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export async function sendContactEmail(data: ContactInput) {
  if (!toEmail) {
    throw new Error("CONTACT_TO_EMAIL is not configured");
  }

  const client = getClient();

  const html = `
    <h2>New contact form submission — Nexari 3D</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    ${data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>` : ""}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
  `;

  const text = [
    "New contact form submission — Nexari 3D",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    "",
    "Message:",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");

  return client.emails.send({
    from: "Nexari Contact <onboarding@resend.dev>",
    to: toEmail,
    replyTo: data.email,
    subject: `New contact from ${data.name}`,
    html,
    text,
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
