'use client';

import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  HelpCircle,
  Layers,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { FAQS, KOPERASI_INFO, SERVICES } from '@/data/koperasiData';
import type { ApiErrorShape, CreateRegistrationInput } from '@/types/koperasi';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

interface FaqAndRegisterProps {
  selectedService?: string;
}

function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, '');
}

function resolveServiceTitle(value?: string): string | null {
  if (!value) return null;
  const matched = SERVICES.find(
    (service) => service.title.toLowerCase() === value.toLowerCase()
  );
  return matched?.title ?? value;
}

export default function FaqAndRegister({ selectedService }: FaqAndRegisterProps) {
  const defaultService = SERVICES[0]?.title ?? 'Simpanan Anggota';
  const resolvedSelectedService = useMemo(
    () => resolveServiceTitle(selectedService),
    [selectedService]
  );

  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [manualService, setManualService] = useState<string | null>(null);
  const [lastAppliedService, setLastAppliedService] = useState<string | null>(null);

  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [recordId, setRecordId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const intentKeyRef = useRef<{ signature: string; key: string } | null>(null);

  const serviceInterest = useMemo(() => {
    if (
      resolvedSelectedService &&
      resolvedSelectedService !== lastAppliedService
    ) {
      return resolvedSelectedService;
    }
    return manualService ?? resolvedSelectedService ?? defaultService;
  }, [resolvedSelectedService, lastAppliedService, manualService, defaultService]);

  const getIntentIdempotencyKey = (payload: CreateRegistrationInput): string => {
    const cleanPhone = normalizePhoneDigits(payload.whatsapp);
    const signature = `${payload.fullName.trim().toLowerCase()}|${cleanPhone}|${payload.serviceInterest}`;

    if (intentKeyRef.current?.signature === signature) {
      return intentKeyRef.current.key;
    }

    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `reg:v1:${crypto.randomUUID()}`
        : `reg:v1:${cleanPhone}:${Date.now()}`;

    intentKeyRef.current = { signature, key: generated };
    return generated;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === 'loading') return;

    const cleanName = fullName.trim();
    const cleanPhone = normalizePhoneDigits(whatsapp);

    if (cleanName.length < 2) {
      setErrorMessage('Masukkan nama lengkap minimal 2 karakter.');
      setSubmitState('error');
      return;
    }

    if (cleanPhone.length < 9) {
      setErrorMessage('Nomor WhatsApp tidak valid. Masukkan nomor aktif.');
      setSubmitState('error');
      return;
    }

    setSubmitState('loading');
    setErrorMessage(null);

    const payload: CreateRegistrationInput = {
      fullName: cleanName,
      whatsapp: cleanPhone,
      serviceInterest,
    };
    const idempotencyKey = getIntentIdempotencyKey(payload);

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({ ...payload, idempotencyKey }),
      });

      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as ApiErrorShape | null;
        setErrorMessage(err?.error?.message ?? 'Gagal menyimpan pendaftaran.');
        setSubmitState('error');
        return;
      }

      const data = (await res.json()) as { id?: string };
      setRecordId(data.id ?? null);
      setSubmitState('success');
      intentKeyRef.current = null;
    } catch {
      setErrorMessage('Koneksi terputus. Coba lagi atau konfirmasi langsung ke WhatsApp.');
      setSubmitState('error');
    }
  };

  const handleCopyRecordId = async () => {
    if (!recordId || typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText(recordId);
    setCopiedId(true);
    window.setTimeout(() => setCopiedId(false), 1800);
  };

  const handleResetForm = () => {
    setSubmitState('idle');
    setErrorMessage(null);
    setRecordId(null);
    setCopiedId(false);
    setFullName('');
    setWhatsapp('');
    setManualService(defaultService);
    setLastAppliedService(resolvedSelectedService);
    intentKeyRef.current = null;
  };

  const whatsappRedirectUrl = useMemo(() => {
    const adminPhone = normalizePhoneDigits(KOPERASI_INFO.whatsappNumber);
    const text = `Assalamu'alaikum Pengurus ${KOPERASI_INFO.name}, saya ${fullName} ingin mendaftar anggota (Layanan: ${serviceInterest}${recordId ? `, Ref: ${recordId}` : ''
      }).`;
    return `https://wa.me/${adminPhone}?text=${encodeURIComponent(text)}`;
  }, [fullName, serviceInterest, recordId]);

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E6042]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>FAQ</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            Yang sering ditanyakan
          </h2>

          <div className="mt-6 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-[#F8F9F6] px-5">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 rounded-lg text-left text-sm font-semibold text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F] sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-150 ${isOpen ? 'rotate-180 text-[#14452F]' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-stone-600">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div id="daftar" className="lg:col-span-6">
          <div className="card-active rounded-3xl border border-stone-200 bg-[#F8F9F6] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E6042]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Pendaftaran Anggota</span>
              </div>
              <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-stone-600 ring-1 ring-stone-200">
                Verifikasi Pengurus
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-900">
              Mari tumbuh bersama
            </h2>

            {submitState === 'success' ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-6">
                <div className="flex items-center gap-2 text-[#14452F]">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-bold">Pendaftaran Tercatat</h3>
                </div>
                <p className="mt-2 text-sm text-stone-600">
                  Jazakumullah khairan, <strong>{fullName}</strong>. Pengajuan untuk{' '}
                  <strong>{serviceInterest}</strong> sudah masuk ke antrean.
                </p>

                {recordId && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#F8F9F6] px-3 py-2 text-xs text-stone-700 ring-1 ring-stone-200">
                    <span className="truncate font-mono">Ref: {recordId}</span>
                    <button
                      type="button"
                      onClick={handleCopyRecordId}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold text-[#14452F] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#14452F]"
                    >
                      {copiedId ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedId ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={whatsappRedirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#14452F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1E6042] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Konfirmasi via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
                  >
                    Daftar Anggota Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="fullName"
                    className="flex items-center gap-1.5 text-xs font-semibold text-stone-700"
                  >
                    <User className="h-3.5 w-3.5 text-[#1E6042]" />
                    <span>Nama Lengkap</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Contoh: Ahmad Fauzi"
                    disabled={submitState === 'loading'}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 focus:border-[#14452F] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14452F] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="whatsapp"
                    className="flex items-center gap-1.5 text-xs font-semibold text-stone-700"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#1E6042]" />
                    <span>Nomor WhatsApp Aktif</span>
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Contoh: 081234567890"
                    disabled={submitState === 'loading'}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 focus:border-[#14452F] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14452F] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="flex items-center gap-1.5 text-xs font-semibold text-stone-700"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#1E6042]" />
                    <span>Layanan yang Diminati</span>
                  </label>
                  <select
                    id="service"
                    disabled={submitState === 'loading'}
                    value={serviceInterest}
                    onChange={(e) => {
                      setManualService(e.target.value);
                      setLastAppliedService(resolvedSelectedService);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 focus:border-[#14452F] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14452F] disabled:opacity-60"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title} ({service.akad})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitState === 'loading'}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14452F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E6042] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState === 'loading' && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  <span>
                    {submitState === 'loading'
                      ? 'Mengirim...'
                      : 'Kirim Pendaftaran Anggota'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}