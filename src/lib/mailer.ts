import nodemailer from 'nodemailer';

export const SITE_CONTACT_EMAIL =
  process.env.SITE_CONTACT_EMAIL?.trim() ||
  process.env.CONTACT_EMAIL?.trim() ||
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  'adopt@miniaturetoypoodle.com';

export class MailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MailerConfigError';
  }
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export function isValidEmail(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  if (/[\r\n\s]/.test(trimmed)) return false;
  return EMAIL_REGEX.test(trimmed);
}

export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

export function sanitizeHeader(value: string, maxLength = 180): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLength);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanEnv(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
}

function getSmtpConfig() {
  const host =
    cleanEnv(process.env.ZOHO_SMTP_HOST) ||
    cleanEnv(process.env.SMTP_HOST) ||
    cleanEnv(process.env.EMAIL_HOST) ||
    cleanEnv(process.env.MAIL_HOST) ||
    'smtp.zoho.com';
  const rawPort = Number(
    cleanEnv(process.env.ZOHO_SMTP_PORT) ||
      cleanEnv(process.env.SMTP_PORT) ||
      cleanEnv(process.env.EMAIL_PORT) ||
      cleanEnv(process.env.MAIL_PORT) ||
      '465'
  );
  const port = Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 465;
  const user =
    cleanEnv(process.env.ZOHO_SMTP_USER) ||
    cleanEnv(process.env.ZOHO_SMTP_USERNAME) ||
    cleanEnv(process.env.ZOHO_SMTP_EMAIL) ||
    cleanEnv(process.env.ZOHO_USER) ||
    cleanEnv(process.env.ZOHO_EMAIL) ||
    cleanEnv(process.env.ZOHO_MAIL) ||
    cleanEnv(process.env.ZOHO_MAIL_USER) ||
    cleanEnv(process.env.SMTP_USER) ||
    cleanEnv(process.env.SMTP_USERNAME) ||
    cleanEnv(process.env.EMAIL_USER) ||
    cleanEnv(process.env.MAIL_USER) ||
    SITE_CONTACT_EMAIL;
  const pass =
    cleanEnv(process.env.ZOHO_SMTP_PASS) ||
    cleanEnv(process.env.ZOHO_SMTP_PASSWORD) ||
    cleanEnv(process.env.ZOHO_APP_PASSWORD) ||
    cleanEnv(process.env.ZOHO_PASS) ||
    cleanEnv(process.env.ZOHO_PASSWORD) ||
    cleanEnv(process.env.ZOHO_MAIL_PASS) ||
    cleanEnv(process.env.SMTP_PASS) ||
    cleanEnv(process.env.SMTP_PASSWORD) ||
    cleanEnv(process.env.EMAIL_PASS) ||
    cleanEnv(process.env.EMAIL_PASSWORD) ||
    cleanEnv(process.env.MAIL_PASS) ||
    '';

  if (!pass) {
    throw new MailerConfigError(
      'Zoho Mail SMTP password (ZOHO_SMTP_PASS) is not configured on the server.'
    );
  }

  return { host, port, user, pass };
}

export interface SendMailOptions {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

function createZohoTransport() {
  const { host, port, user, pass } = getSmtpConfig();

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return { transporter, user };
}

export async function sendZohoMail({
  to,
  subject,
  text,
  html,
  replyTo,
}: SendMailOptions) {
  const { transporter, user } = createZohoTransport();

  try {
    await transporter.sendMail({
      from: `Miniature Toy Poodle <${user}>`,
      to: sanitizeHeader(to, 254),
      replyTo: replyTo ? sanitizeHeader(replyTo, 254) : undefined,
      subject: sanitizeHeader(subject, 200),
      text,
      html,
    });
  } finally {
    transporter.close();
  }
}

export async function sendZohoMailPair(
  primary: SendMailOptions,
  autoReply?: SendMailOptions
) {
  const { transporter, user } = createZohoTransport();

  try {
    await transporter.sendMail({
      from: `Miniature Toy Poodle <${user}>`,
      to: sanitizeHeader(primary.to, 254),
      replyTo: primary.replyTo ? sanitizeHeader(primary.replyTo, 254) : undefined,
      subject: sanitizeHeader(primary.subject, 200),
      text: primary.text,
      html: primary.html,
    });

    if (autoReply) {
      try {
        await transporter.sendMail({
          from: `Miniature Toy Poodle <${user}>`,
          to: sanitizeHeader(autoReply.to, 254),
          replyTo: autoReply.replyTo
            ? sanitizeHeader(autoReply.replyTo, 254)
            : undefined,
          subject: sanitizeHeader(autoReply.subject, 200),
          text: autoReply.text,
          html: autoReply.html,
        });
      } catch {
        // Auto-reply failure must not block confirmed primary notification
      }
    }
  } finally {
    transporter.close();
  }
}
