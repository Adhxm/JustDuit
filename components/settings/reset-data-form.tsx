"use client";

import { useState, useTransition } from "react";
import { AlertTriangle, RotateCcw, X, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { resetAllUserData } from "@/app/protected/settings/actions";

export function ResetDataForm() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    setError(null);
    setSuccess(null);
    startTransition(async () => {
      const res = await resetAllUserData(formData);
      if (res?.error) setError(res.error);
      if (res?.success) {
        setSuccess(res.message ?? "Berhasil.");
        setTimeout(() => {
          setOpen(false);
          setSuccess(null);
        }, 1800);
      }
    });
  }

  function closeModal() {
    if (isPending) return;
    setOpen(false);
    setError(null);
    setSuccess(null);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
      >
        <RotateCcw className="h-4 w-4" />
        Reset Semua Data ke Default
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="max-h-[90dvh] w-full max-w-md overflow-hidden overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header modal */}
            <div className="flex items-start justify-between border-b border-slate-100 bg-slate-50/50 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Reset Semua Data?
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tindakan ini tidak bisa dibatalkan
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={isPending}
                aria-label="Tutup"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-600 disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form action={handleSubmit} className="p-5">
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <p className="mb-1 font-semibold">Akan dihapus permanen:</p>
                <ul className="list-inside list-disc space-y-0.5 text-xs">
                  <li>Semua transaksi & riwayat</li>
                  <li>Semua dompet/akun</li>
                  <li>Semua kategori (custom)</li>
                  <li>Semua budget</li>
                  <li>Semua auto-debit & log</li>
                  <li>Semua target tabungan</li>
                </ul>
                <p className="mt-2 text-xs">
                  Akan dibuat ulang: kategori default + dompet{" "}
                  <strong>Tunai</strong> & <strong>Bank</strong>. Profil tetap
                  dipertahankan.
                </p>
              </div>

              <div className="space-y-4">
                <section>
                  <Label
                    htmlFor="confirmation"
                    className="mb-2 block text-sm font-semibold text-slate-900"
                  >
                    Ketik{" "}
                    <span className="font-mono font-bold text-red-600">
                      RESET
                    </span>{" "}
                    untuk konfirmasi
                  </Label>
                  <Input
                    id="confirmation"
                    name="confirmation"
                    type="text"
                    autoComplete="off"
                    placeholder="RESET"
                    required
                    disabled={isPending}
                    className="h-11 w-full min-w-0 rounded-xl"
                  />
                </section>

                <section>
                  <Label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-slate-900"
                  >
                    Password akun
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    required
                    disabled={isPending}
                    className="h-11 w-full min-w-0 rounded-xl"
                  />
                </section>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-4 break-words rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                  {success}
                </div>
              )}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isPending}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 sm:w-auto"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  {isPending ? "Memproses..." : "Ya, Reset Semua"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}