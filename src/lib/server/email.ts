import "server-only";
import { createTransport } from "nodemailer";

export async function sendSignInLink(to: string, link: string): Promise<void> {
  const href = link.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  await createTransport(process.env.SMTP_URL).sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: "Sign in to PipeOmics",
    text: `Sign in to PipeOmics:\n${link}\n\nThis link works once and expires after one hour. If you did not ask for it, you can ignore this email.`,
    html: `<h2>Sign in to PipeOmics</h2><p><a href="${href}">Sign in</a></p><p>This link works once and expires after one hour. If you did not ask for it, you can ignore this email.</p>`,
  });
}
