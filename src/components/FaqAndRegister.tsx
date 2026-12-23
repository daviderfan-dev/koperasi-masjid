'use client';

import { useState, type FormEvent } from 'react';
import { ChevronDown, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { FAQS, SERVICES, KOPERASI_INFO } from '@/data/koperasiData';
import type { ApiErrorShape, CreateRegistrationInput } from '@/types/koperasi';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export default function FaqAndRegister() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [formData, setFormData] = useState<CreateRegistrationInput>({
    fullName: '',
    whatsapp: '',
    serviceInterest: SERVICES[0]?.title ?? 'Simpanan Amanah',
  });
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [recordId, setRecordId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === 'loading') return;

    setSubmitState('loading');
    setErrorMessage(null);

    const idempotencyKey = `${formData.whatsapp.replace(/\D/g, '')}:${Date.now().toString().slice(0, 8)}`;

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({ ...formData, idempotencyKey }),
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
    } catch {
      setErrorMessage('Koneksi terputus. Coba lagi atau konfirmasi langsung ke WhatsApp.');
      setSubmitState('error');
    }
  };

  const whatsappRedirectUrl = `https://wa.me/${KOPERASI_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu'alaikum Pengurus ${KOPERASI_INFO.name}, saya ${formData.fullName} ingin mendaftar anggota (Layanan: ${formData.serviceInterest}).`
  )}`;

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1E6042]">FAQ</p>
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
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-stone-900 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div id="daftar" className="lg:col-span-6">
          <div className="rounded-3xl border border-stone-200 bg-[#F8F9F6] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E6042]">
              Pendaftaran Anggota
            </p>
            <h2 className="mt-2 text-2xl font-bold text-stone-900">Mari tumbuh bersama</h2>

            {submitState === 'success' ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-6">
                <div className="flex items-center gap-2 text-[#14452F]">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-bold">Pendaftaran Tercatat</h3>
                </div>
                <p className="mt-2 text-sm text-stone-600">
                  Jazakumullah khairan, <strong>{formData.fullName}</strong>.
                  {recordId ? ` Kode referensi: ${recordId}.` : ''}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={whatsappRedirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#14452F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E6042]"
                  >
                    Konfirmasi via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitState('idle')}
                    className="rounded-xl border border-stone-300 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                  >
                    Daftar Anggota Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                  <label htmlFor="fullName" className="block text-xs font-semibold text-stone-700">
                    Nama Lengkap
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    disabled={submitState === 'loading'}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none focus:border-[#14452F] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="whatsapp" className="block text-xs font-semibold text-stone-700">
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    required
                    disabled={submitState === 'loading'}
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none focus:border-[#14452F] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-stone-700">
                    Layanan yang Diminati
                  </label>
                  <select
                    id="service"
                    disabled={submitState === 'loading'}
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none focus:border-[#14452F] disabled:opacity-60"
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14452F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E6042] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{submitState === 'loading' ? 'Mengirim...' : 'Kirim Pendaftaran Anggota'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}