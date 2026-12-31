import { NextRequest, NextResponse } from 'next/server';
import { leadEmailHtml, notifyOwner } from '@/lib/notify';

const PORTAL_API = 'https://onboarding.simplifyingbusinesses.com/api/v1/intake';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, company } = body;

    // The free-text answer ("What isn't finished?") used to be collected into React state on /book
    // and never sent. It now travels: here as `message`, forwards to the portal as `additionalNotes`
    // so it lands on the lead row, not only in the notification email.
    const note =
      (typeof body.message === 'string' && body.message.trim()) ||
      (typeof body.notes === 'string' && body.notes.trim()) ||
      (typeof body.details === 'string' && body.details.trim()) ||
      null;

    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: 'firstName, lastName, and email are required' },
        { status: 400 }
      );
    }

    const lead = {
      name: `${firstName ?? ''} ${lastName ?? ''}`.trim(),
      email,
      phone,
      company,
      service: body.service ?? body.interest ?? body.topic ?? null,
      message: note,
    };

    // Forward to ALBS portal API
    let res: Response | null = null;
    let data: Record<string, unknown> = {};
    try {
      res = await fetch(PORTAL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, phone, company, additionalNotes: note }),
      });
      data = await res.json();
    } catch (e) {
      data = { error: e instanceof Error ? e.message : 'portal unreachable' };
    }

    // The portal returns either a booking token or a plain success payload depending on the
    // service mix. Treating a created lead as a failure produced a false 'CRM write FAILED' alert,
    // which is worse than no alert: it trains you to ignore the one that matters.
    const ok = !!res?.ok && (!!data.token || data.success === true || !!data.leadId);
    const leadId = typeof data.leadId === 'string' ? data.leadId : undefined;

    // Notify regardless of outcome. A lead that failed to record is exactly the one worth an email:
    // silently losing an enquiry is worse than a noisy inbox.
    await notifyOwner({
      subject: ok
        ? `Site enquiry — ${lead.name || 'unknown'}${lead.company ? ` (${lead.company})` : ''}`
        : `Site enquiry NEEDS ATTENTION — ${lead.name || 'unknown'} (CRM write failed)`,
      html: leadEmailHtml(lead, { ok, leadId, source: req.headers.get('referer') || 'contact form' }),
      replyTo: typeof email === 'string' ? email : undefined,
    });

    if (ok) {
      // Only offer the booking redirect when the portal actually issued a token. Building the URL
      // with an undefined token sends a real lead to a broken page, which is worse than a plain
      // acknowledgement.
      if (typeof data.token === 'string' && data.token.length > 0) {
        return NextResponse.json({
          redirect: `https://calendar.simplifyingbusinesses.com/book?token=${data.token}`,
        });
      }
      return NextResponse.json({
        success: true,
        leadId: leadId ?? null,
        message: 'Thanks — we have your details and will come back to you today.',
      });
    }

    return NextResponse.json(data, { status: res?.status ?? 502 });
  } catch (error) {
    console.error('Intake error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
