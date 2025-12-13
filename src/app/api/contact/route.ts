import { NextRequest, NextResponse } from 'next/server';
import { saveContactForm } from '../../../lib/db/forms';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    await saveContactForm(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: 'Failed to save' }, { status: 500 });
  }
}
