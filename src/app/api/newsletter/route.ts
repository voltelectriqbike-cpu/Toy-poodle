import { NextResponse } from 'next/server';
import {
  escapeHtml,
  isValidEmail,
  MailerConfigError,
  sanitizeText,
  sendZohoMail,
  SITE_CONTACT_EMAIL,
} from '@/lib/mailer';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    const email = sanitizeText(body?.email, 254).toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    await sendZohoMail({
      to: SITE_CONTACT_EMAIL,
      replyTo: email,
      subject: `New Upcoming Litters Subscriber — ${email}`,
      text: `New litter alert subscriber from miniaturetoypoodle.com:\n\nEmail: ${email}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #2C2623; max-width: 560px; margin: 0 auto; padding: 20px; background: #FAF8F5; border: 1px solid #E6DFD7; border-radius: 12px;">
          <h3 style="font-family: Georgia, serif; margin-top: 0;">New Upcoming Litters Subscriber</h3>
          <p style="font-size: 14px;">Email: <strong>${escapeHtml(email)}</strong></p>
        </div>
      `,
    });

    try {
      await sendZohoMail({
        to: email,
        replyTo: SITE_CONTACT_EMAIL,
        subject: 'Subscribed to Upcoming Litters — Miniature Toy Poodle',
        text: [
          'Thank you for joining the Miniature Toy Poodle upcoming litters list!',
          'You will receive early notifications when new Toy & Miniature Poodle puppies are born.',
          '',
          `Questions? Reply to ${SITE_CONTACT_EMAIL}.`,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #2C2623; max-width: 560px; margin: 0 auto; padding: 20px; background: #FAF8F5; border: 1px solid #E6DFD7; border-radius: 12px;">
            <h3 style="font-family: Georgia, serif; margin-top: 0;">You’re on the Upcoming Litters List!</h3>
            <p style="font-size: 14px; line-height: 1.6;">
              Thank you for subscribing. You will be among the first to know when new AKC Toy &amp; Miniature Poodle litters arrive.
            </p>
            <p style="font-size: 13px; color: #5C524B; margin-bottom: 0;">
              Miniature Toy Poodle &middot; ${escapeHtml(SITE_CONTACT_EMAIL)}
            </p>
          </div>
        `,
      });
    } catch {
      // Best-effort subscriber welcome email
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof MailerConfigError) {
      return NextResponse.json(
        {
          error: `Newsletter signup email is not active yet. Please email ${SITE_CONTACT_EMAIL} directly.`,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error: `Unable to subscribe right now. Please try again or email ${SITE_CONTACT_EMAIL}.`,
      },
      { status: 500 }
    );
  }
}
