import nodemailer from "nodemailer";

type MailMessage = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

function buildTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });
}

export async function sendMail(message: MailMessage) {
  const transport = buildTransport();

  if (!transport) {
    console.info("[mail:preview]", message.subject, message.to);
    console.info(message.text);
    return { preview: true };
  }

  return transport.sendMail({
    from: process.env.SMTP_FROM ?? "AIMLVFXInfra <no-reply@aimlvfxinfra.cloud>",
    ...message,
  });
}