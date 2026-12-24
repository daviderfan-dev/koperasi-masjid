import { NextRequest, NextResponse } from 'next/server';
import { getSanityWriteClient } from '@/lib/sanity.client';
import type { ApiErrorShape, CreateRegistrationInput } from '@/types/koperasi';

function jsonError(status: number, code: string, message: string, details?: unknown) {
  const body: ApiErrorShape = { error: { code, message, details } };
  return NextResponse.json(body, { status });
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
}

export async function POST(req: NextRequest) {
  let payload: CreateRegistrationInput;
  try {
    payload = (await req.json()) as CreateRegistrationInput;
  } catch {
    return jsonError(400, 'INVALID_JSON', 'Format permintaan tidak valid.');
  }

  const fullName = payload.fullName?.trim() ?? '';
  const whatsapp = normalizePhone(payload.whatsapp ?? '');
  const serviceInterest = payload.serviceInterest?.trim() ?? '';

  if (fullName.length < 2) {
    return jsonError(422, 'VALIDATION_ERROR', 'Nama lengkap minimal 2 karakter.');
  }
  if (whatsapp.length < 9 || whatsapp.length > 16) {
    return jsonError(422, 'VALIDATION_ERROR', 'Nomor WhatsApp tidak valid.');
  }
  if (!serviceInterest) {
    return jsonError(422, 'VALIDATION_ERROR', 'Layanan yang diminati wajib dipilih.');
  }

  const idempotencyKey =
    req.headers.get('idempotency-key')?.trim() ||
    payload.idempotencyKey?.trim() ||
    `${whatsapp}:${serviceInterest.toLowerCase().replace(/\s+/g, '-')}`;

  const client = getSanityWriteClient();
  if (!client) {
    return jsonError(
      503,
      'CMS_NOT_CONFIGURED',
      'Penyimpanan Sanity belum dikonfigurasi di server. Gunakan konfirmasi WhatsApp.'
    );
  }

  const docId = `reg-${idempotencyKey.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80)}`;
  const existing = await client.fetch<{ _id: string } | null>(
    `*[_id == $id][0]{ _id }`,
    { id: docId }
  );

  if (existing) {
    return NextResponse.json(
      { id: existing._id, status: 'PENDING', duplicate: true },
      { status: 200 }
    );
  }

  const doc = {
    _id: docId,
    _type: 'memberRegistration',
    fullName: fullName.trim(),
    whatsapp: whatsapp.trim(),
    serviceInterest: serviceInterest.trim(),
    status: 'new',
    idempotencyKey: docId,
    submittedAt: new Date().toISOString(),
  };

  const sanityWriteClient = getSanityWriteClient();

  if (!sanityWriteClient) {
    return NextResponse.json(
      { error: 'Konfigurasi Sanity server belum lengkap.' },
      { status: 500 }
    );
  }

  const created = await sanityWriteClient.createOrReplace(doc);
  return NextResponse.json(
    { id: created._id, status: 'PENDING', duplicate: false },
    { status: 201 }
  );
}
