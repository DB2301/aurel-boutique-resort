import { NextRequest, NextResponse } from 'next/server';
import { bookingSchema } from '@/lib/booking-schema';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Please review the highlighted booking details.', errors: parsed.error.flatten().fieldErrors }, { status: 400 });
    }
    const booking = parsed.data;
    // Quietly accept honeypot submissions without forwarding them.
    if (booking.website) return NextResponse.json({ ok: true, message: 'Your enquiry has been received.' });

    // Optional distributed rate limit (Upstash Redis REST). Configure both values in production.
    const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
    const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (redisUrl && redisToken) {
      const forwarded = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
      const key = `aurel:booking:${forwarded.replace(/[^a-zA-Z0-9:.]/g, '_')}`;
      const limitResponse = await fetch(`${redisUrl.replace(/\/$/, '')}/pipeline`, {
        method: 'POST', headers: { Authorization: `Bearer ${redisToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify([{ command: ['INCR', key] }, { command: ['EXPIRE', key, '60', 'NX'] }]), signal: AbortSignal.timeout(3000)
      });
      if (!limitResponse.ok) throw new Error('Rate limiter unavailable');
      const limitData = await limitResponse.json();
      const count = Number(limitData?.[0]?.result ?? 0);
      if (count > 5) return NextResponse.json({ ok: false, message: 'Too many enquiries from this connection. Please wait a minute and try again.' }, { status: 429 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.BOOKING_TO_EMAIL;
    const from = process.env.BOOKING_FROM_EMAIL;
    if (!apiKey || !to || !from) {
      return NextResponse.json({ ok: false, message: 'Booking enquiries are not configured yet. Please contact the resort directly.' }, { status: 503 });
    }

    const safe = (value: string) => value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
    const subject = `AUREL stay enquiry — ${booking.name} (${booking.checkIn})`;
    const html = `
      <div style="font-family:Arial,sans-serif;color:#20251d;max-width:640px;margin:auto">
        <p style="letter-spacing:3px;color:#8a774d;font-size:11px">AUREL · BOUTIQUE RESORTS</p>
        <h1 style="font-family:Georgia,serif;font-weight:400">New stay enquiry</h1>
        <p>A guest has submitted a booking enquiry. This is not a confirmed reservation.</p>
        <table cellpadding="9" cellspacing="0" style="border-collapse:collapse;width:100%">
          ${[['Guest',booking.name],['Email',booking.email],['Phone',booking.phone || 'Not provided'],['Check-in',booking.checkIn],['Check-out',booking.checkOut],['Guests',`${booking.adults} adults · ${booking.children} children`],['Room preference',booking.room],['Message',booking.message || '—']].map(([k,v])=>`<tr><td style="border-bottom:1px solid #e7e2d7;color:#777;width:35%">${k}</td><td style="border-bottom:1px solid #e7e2d7">${safe(v)}</td></tr>`).join('')}
        </table>
      </div>`;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: booking.email, subject, html }),
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error('Resend booking email failed:', response.status, detail);
      return NextResponse.json({ ok: false, message: 'We could not send your enquiry right now. Please try again shortly.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true, message: 'Your enquiry has been sent. Our reservations team will be in touch shortly.' });
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json({ ok: false, message: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
