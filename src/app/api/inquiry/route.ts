import { NextResponse } from 'next/server';
import { PUPPIES } from '@/data/puppies';
import {
  escapeHtml,
  isValidEmail,
  MailerConfigError,
  sanitizeText,
  sendZohoMailPair,
  SITE_CONTACT_EMAIL,
} from '@/lib/mailer';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const city = sanitizeText(body.city, 80);
    const state = sanitizeText(body.state, 20);
    const inquiryType = sanitizeText(body.inquiryType, 100);
    const message = sanitizeText(body.message, 2000);
    const puppyId = sanitizeText(body.puppyId, 60);

    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (phone.length < 7) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    if (message.length < 5) {
      return NextResponse.json(
        { error: 'Please include a short message about the puppy.' },
        { status: 400 }
      );
    }

    const matchedPuppy = PUPPIES.find((p) => p.id === puppyId);
    const puppySummary = matchedPuppy
      ? `${matchedPuppy.name} (${matchedPuppy.breed}, ${matchedPuppy.color})`
      : 'General Puppy Inquiry';
    const locationLine = [city, state].filter(Boolean).join(', ');

    const subject = `Puppy Inquiry: ${puppySummary} — ${name}`;

    const text = [
      `New Puppy Inquiry from miniaturetoypoodle.com`,
      ``,
      `Puppy: ${puppySummary}`,
      inquiryType ? `Inquiry Topic: ${inquiryType}` : null,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      locationLine ? `Location: ${locationLine}` : null,
      ``,
      `Message:`,
      message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const html = `
      <div style="font-family: Georgia, serif; color: #2C2623; max-width: 600px; margin: 0 auto; padding: 24px; background: #FAF8F5; border: 1px solid #E6DFD7; border-radius: 12px;">
        <h2 style="margin-top: 0; color: #2C2623;">New Puppy Inquiry</h2>
        <p style="font-family: Arial, sans-serif; font-size: 14px; color: #5C524B;">
          <strong>Puppy:</strong> ${escapeHtml(puppySummary)}<br/>
          ${inquiryType ? `<strong>Inquiry Topic:</strong> ${escapeHtml(inquiryType)}<br/>` : ''}
          <strong>Name:</strong> ${escapeHtml(name)}<br/>
          <strong>Email:</strong> ${escapeHtml(email)}<br/>
          <strong>Phone:</strong> ${escapeHtml(phone)}${locationLine ? `<br/><strong>Location:</strong> ${escapeHtml(locationLine)}` : ''}
        </p>
        <div style="font-family: Arial, sans-serif; font-size: 14px; background: #FFFFFF; padding: 16px; border-radius: 8px; border: 1px solid #E6DFD7; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    await sendZohoMailPair(
      {
        to: SITE_CONTACT_EMAIL,
        replyTo: email,
        subject,
        text,
        html,
      },
      {
        to: email,
        replyTo: SITE_CONTACT_EMAIL,
        subject: `We received your inquiry for ${matchedPuppy ? matchedPuppy.name : 'our puppies'}`,
        text: [
          `Hi ${name},`,
          ``,
          `Thank you for reaching out to Miniature Toy Poodle regarding ${puppySummary}.`,
          `Our team will reply to you shortly by email or phone (${phone}).`,
          ``,
          `Warm regards,`,
          `Miniature Toy Poodle`,
          `${SITE_CONTACT_EMAIL}`,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #2C2623; max-width: 600px; margin: 0 auto; padding: 24px; background: #FAF8F5; border: 1px solid #E6DFD7; border-radius: 12px;">
            <h2 style="font-family: Georgia, serif; margin-top: 0;">Thank You, ${escapeHtml(name)}</h2>
            <p style="font-size: 14px; line-height: 1.6;">
              We have received your inquiry regarding <strong>${escapeHtml(puppySummary)}</strong>. Our breeder team will follow up shortly via email or phone (${escapeHtml(phone)}).
            </p>
            <p style="font-size: 13px; color: #5C524B; margin-bottom: 0;">
              Miniature Toy Poodle &middot; ${escapeHtml(SITE_CONTACT_EMAIL)}
            </p>
          </div>
        `,
      }
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof MailerConfigError) {
      return NextResponse.json(
        {
          error: `Email delivery is not active yet because Zoho Mail credentials are missing on the server. Please email ${SITE_CONTACT_EMAIL} directly.`,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error: `Unable to send inquiry right now. Please try again or email ${SITE_CONTACT_EMAIL}.`,
      },
      { status: 500 }
    );
  }
}
