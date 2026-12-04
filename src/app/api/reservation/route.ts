import { NextResponse } from 'next/server';
import { PUPPIES, US_STATES } from '@/data/puppies';
import {
  escapeHtml,
  isValidEmail,
  MailerConfigError,
  sanitizeText,
  sendZohoMail,
  SITE_CONTACT_EMAIL,
} from '@/lib/mailer';

export const runtime = 'nodejs';

const ALLOWED_PAYMENT_METHODS = [
  'Apple Pay',
  'Zelle',
  'Credit Card',
  'Bank Transfer',
] as const;

type PaymentMethod = (typeof ALLOWED_PAYMENT_METHODS)[number];

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid reservation request.' },
        { status: 400 }
      );
    }

    const rawCustomer = body.customer as Record<string, unknown> | undefined;
    if (!rawCustomer || typeof rawCustomer !== 'object') {
      return NextResponse.json(
        { error: 'Customer contact details are required.' },
        { status: 400 }
      );
    }

    const name = sanitizeText(rawCustomer.name, 120);
    const email = sanitizeText(rawCustomer.email, 254).toLowerCase();
    const phone = sanitizeText(rawCustomer.phone, 40);
    const city = sanitizeText(rawCustomer.city, 100);
    const state = sanitizeText(rawCustomer.state, 10).toUpperCase();
    const paymentMethod = sanitizeText(body.paymentMethod, 40) as PaymentMethod;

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

    if (!US_STATES.includes(state as (typeof US_STATES)[number])) {
      return NextResponse.json(
        { error: 'Please select a valid US state.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_PAYMENT_METHODS.includes(paymentMethod)) {
      return NextResponse.json(
        { error: 'Please select a valid payment method.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.puppyIds) || body.puppyIds.length === 0) {
      return NextResponse.json(
        { error: 'Your reservation cart is empty.' },
        { status: 400 }
      );
    }

    const uniqueIds = Array.from(
      new Set(
        body.puppyIds
          .map((id) => sanitizeText(id, 60))
          .filter((id) => id.length > 0)
      )
    ).slice(0, 10);

    const selectedPuppies = uniqueIds
      .map((id) => PUPPIES.find((p) => p.id === id))
      .filter((p): p is (typeof PUPPIES)[number] => Boolean(p));

    if (selectedPuppies.length === 0 || selectedPuppies.length !== uniqueIds.length) {
      return NextResponse.json(
        { error: 'One or more selected puppies could not be verified.' },
        { status: 400 }
      );
    }

    const unavailable = selectedPuppies.find((p) => p.status !== 'Available');
    if (unavailable) {
      return NextResponse.json(
        { error: `${unavailable.name} is no longer available for reservation.` },
        { status: 409 }
      );
    }

    // Always compute pricing server-side from catalog records
    const totalDepositUsd = selectedPuppies.reduce((sum, p) => sum + p.deposit, 0);
    const totalPriceUsd = selectedPuppies.reduce((sum, p) => sum + p.price, 0);
    const referenceId = `MTP-${Date.now().toString(36).toUpperCase()}`;

    const puppyLinesText = selectedPuppies
      .map(
        (p) =>
          `- ${p.name} (${p.breed}, ${p.gender}, ${p.color}) | Price: $${p.price.toLocaleString()} USD | Deposit: $${p.deposit.toLocaleString()} USD`
      )
      .join('\n');

    const puppyLinesHtml = selectedPuppies
      .map(
        (p) =>
          `<li><strong>${escapeHtml(p.name)}</strong> (${escapeHtml(p.breed)}, ${escapeHtml(p.gender)}, ${escapeHtml(p.color)}) — Deposit: $${p.deposit.toLocaleString()} USD (Total Price: $${p.price.toLocaleString()} USD)</li>`
      )
      .join('');

    const subject = `Puppy Reservation Order ${referenceId} — ${name} ($${totalDepositUsd.toLocaleString()} USD)`;

    const text = [
      `New Puppy Reservation Order (${referenceId})`,
      ``,
      `Customer: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Delivery Location: ${city ? `${city}, ` : ''}${state}, USA`,
      `Preferred Payment Method: ${paymentMethod}`,
      ``,
      `Selected Puppies:`,
      puppyLinesText,
      ``,
      `Total Deposit Due: $${totalDepositUsd.toLocaleString()} USD`,
      `Total Adoption Price: $${totalPriceUsd.toLocaleString()} USD`,
    ].join('\n');

    const html = `
      <div style="font-family: Arial, sans-serif; color: #2C2623; max-width: 620px; margin: 0 auto; padding: 24px; background: #FAF8F5; border: 1px solid #E6DFD7; border-radius: 12px;">
        <h2 style="font-family: Georgia, serif; margin-top: 0;">New Puppy Reservation Order</h2>
        <p style="font-size: 13px; color: #C87D55; font-weight: bold;">Reference: ${escapeHtml(referenceId)}</p>
        <p style="font-size: 14px; line-height: 1.6;">
          <strong>Customer:</strong> ${escapeHtml(name)}<br/>
          <strong>Email:</strong> ${escapeHtml(email)}<br/>
          <strong>Phone:</strong> ${escapeHtml(phone)}<br/>
          <strong>US Location:</strong> ${escapeHtml(city ? `${city}, ${state}` : state)}<br/>
          <strong>Payment Method:</strong> ${escapeHtml(paymentMethod)}
        </p>
        <h3 style="font-size: 14px; margin-bottom: 8px;">Reserved Puppies</h3>
        <ul style="font-size: 14px; line-height: 1.6; padding-left: 20px;">${puppyLinesHtml}</ul>
        <p style="font-size: 15px; font-weight: bold; margin-top: 16px;">
          Total Deposit Due: $${totalDepositUsd.toLocaleString()} USD
        </p>
      </div>
    `;

    await sendZohoMail({
      to: SITE_CONTACT_EMAIL,
      replyTo: email,
      subject,
      text,
      html,
    });

    // Best-effort customer order confirmation email
    try {
      await sendZohoMail({
        to: email,
        replyTo: SITE_CONTACT_EMAIL,
        subject: `Reservation Request Received (${referenceId}) — Miniature Toy Poodle`,
        text: [
          `Hi ${name},`,
          ``,
          `Thank you for your puppy reservation request (${referenceId}).`,
          `Preferred Payment Method: ${paymentMethod}`,
          `Deposit Amount: $${totalDepositUsd.toLocaleString()} USD`,
          ``,
          `Selected Puppies:`,
          puppyLinesText,
          ``,
          `Our team will send your ${paymentMethod} instructions and coordinate delivery to ${city ? `${city}, ` : ''}${state} within 2 hours.`,
          ``,
          `Miniature Toy Poodle`,
          `${SITE_CONTACT_EMAIL}`,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #2C2623; max-width: 620px; margin: 0 auto; padding: 24px; background: #FAF8F5; border: 1px solid #E6DFD7; border-radius: 12px;">
            <h2 style="font-family: Georgia, serif; margin-top: 0;">Reservation Request Received</h2>
            <p style="font-size: 13px; color: #C87D55; font-weight: bold;">Reference: ${escapeHtml(referenceId)}</p>
            <p style="font-size: 14px; line-height: 1.6;">
              Hi ${escapeHtml(name)}, thank you for reserving with Miniature Toy Poodle. Our team will email your <strong>${escapeHtml(paymentMethod)}</strong> instructions and delivery schedule to ${escapeHtml(city ? `${city}, ${state}` : state)} within 2 hours.
            </p>
            <ul style="font-size: 14px; line-height: 1.6; padding-left: 20px;">${puppyLinesHtml}</ul>
            <p style="font-size: 14px; font-weight: bold;">Deposit Amount: $${totalDepositUsd.toLocaleString()} USD</p>
            <p style="font-size: 13px; color: #5C524B; margin-bottom: 0;">
              Questions? Reply directly to ${escapeHtml(SITE_CONTACT_EMAIL)}.
            </p>
          </div>
        `,
      });
    } catch {
      // Do not fail confirmed order email if auto-reply fails
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      totalDepositUsd,
    });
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
        error: `Unable to submit reservation right now. Please try again or email ${SITE_CONTACT_EMAIL}.`,
      },
      { status: 500 }
    );
  }
}
