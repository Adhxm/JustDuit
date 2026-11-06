import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  Building2,
  Smartphone,
  CreditCard,
  TrendingUp,
  PiggyBank,
  Landmark,
  Coins,
  Briefcase,
  Banknote,
  Pencil,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Clock,
  ReceiptText,
  ArrowRight,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { formatRupiah, formatDate, cn } from "@/lib/utils";

export const instant = false;

type AccountType =
  | "cash"
  | "bank"
  | "ewallet"
  | "credit"
  | "investment"
  | "other";

const ICON_MAP: Record<string, typeof Wallet> = {
  wallet: Wallet,
  "building-2": Building2,
  smartphone: Smartphone,
  "credit-card": CreditCard,
  "trending-up": TrendingUp,
  "piggy-bank": PiggyBank,
  landmark: Landmark,
  coins: Coins,
  briefcase: Briefcase,
  banknote: Banknote,
};

const TYPE_LABEL: Record<AccountType, string> = {
  cash: "Tunai",
  bank: "Bank",
  ewallet: "E-Wallet",
  credit: "Kartu Kredit",
  investment: "Investasi",
  other: "Lainnya",
};

const INITIAL_BALANCE_NOTE_PREFIX = "[Saldo Awal]";

type TxRow = {
  id: string;
  type: "income" | "expense" | "transfer";
  amount: number | string;
  note: string | null;
  transaction_date: string;
  category: { name: string; color: string | null } | { name: string; color: string | null }[] | null;
  to_account: { name: string } | { name: string }[] | null;
};

function getRelation<T>(relation: T | T[] | null | undefined): T | null {
  if (!relation) return null;
  if (Array.isArray(relation)) return relation[0] ?? null;
  return relation;
}

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  // 1. Fetch akun
  const { data: account, error: accountError } = await supabase
    .from("accounts")
    .select("id, name, type, balance, initial_balance, color, icon, is_active, created_at, updated_at")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (accountError || !account) {
    console.error("Account detail error:", accountError?.message);
    notFound();
  }

  // 2. Fetch statistik transaksi (income/expense/transfer) pada akun ini
  const { data: txStats } = await supabase
    .from("transactions")
    .select("type, amount, note")
    .eq("user_id", user.id)
    .or(`account_id.eq.${id},to_account_id.eq.${id}`);

  const stats = { income: 0, expense: 0, transferIn: 0, transferOut: 0, count: 0 };
  for (const tx of txStats ?? []) {
    const t = tx as { type: string; amount: number | string; note: string | null };
    if (t.note?.startsWith(INITIAL_BALANCE_NOTE_PREFIX)) continue; // skip saldo awal
    stats.count += 1;
    const amt = Number(t.amount);
    if (t.type === "income") stats.income += amt;
    else if (t.type === "expense") stats.expense += amt;
    else if (t.type === "transfer") {
      // Kalau akun ini sumber → transfer out
      // Kalau akun ini tujuan → transfer in
      // Kita cek sederhana: kalau dari query, kita bisa trace via account_id vs to_account_id
      // Untuk akurasi, kita perlu fetch account_id dan to_account_id juga
    }
  }

  // Refetch dengan kolom akun untuk pisah transfer in/out
  const { data: txFull } = await supabase
    .from("transactions")
    .select("id, type, amount, note, account_id, to_account_id")
    .eq("user_id", user.id)
    .or(`account_id.eq.${id},to_account_id.eq.${id}`);

  for (const tx of txFull ?? []) {
    if (tx.type !== "transfer") continue;
    if (tx.note?.startsWith(INITIAL_BALANCE_NOTE_PREFIX)) continue;
    const amt = Number(tx.amount);
    if (tx.account_id === id) stats.transferOut += amt;
    if (tx.to_account_id === id) stats.transferIn += amt;
  }

  // 3. Fetch 10 transaksi terbaru
  const { data: recentTxs } = await supabase
    .from("transactions")
    .select(`
      id, type, amount, note, transaction_date,
      category:categories (name, color),
      to_account:accounts!transactions_to_account_id_fkey (name)
    `)
    .eq("user_id", user.id)
    .or(`account_id.eq.${id},to_account_id.eq.${id}`)
    .order("transaction_date", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(10);

  const recent = (recentTxs ?? []) as unknown as TxRow[];

  const Icon = ICON_MAP[account.icon ?? "wallet"] ?? Wallet;
  const finalColor = account.color ?? "#3b82f6";
  const balance = Number(account.balance);
  const type = account.type as AccountType;

  return (
    <div className="mx-auto w-full min-w-0 max-w-3xl space-y-4 pb-8 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/protected/accounts"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Akun
        </Link>
        <Link
          href={`/protected/accounts/new?edit=${account.id}`}
          className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
        >
          <Pencil className="h-4 w-4" /> Edit Akun
        </Link>
      </div>

      {/* Hero Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:rounded-3xl">
        <div
          className="flex flex-col items-center justify-center px-4 py-8 text-center sm:px-6 sm:py-12"
          style={{ background: `linear-gradient(to bottom, ${finalColor}10, transparent)` }}
        >
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl sm:h-20 sm:w-20"
            style={{ backgroundColor: `${finalColor}20`, color: finalColor }}
          >
            <Icon className="h-8 w-8 sm:h-10 sm:w-10" />
          </div>

          <h1 className="mt-4 break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {account.name}
          </h1>

          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {TYPE_LABEL[type]}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                account.is_active
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-200 text-slate-600"
              )}
            >
              {account.is_active ? (
                <>
                  <CheckCircle2 className="h-3 w-3" /> Aktif
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3" /> Nonaktif
                </>
              )}
            </span>
          </div>

          <p className="mt-6 text-xs font-medium uppercase tracking-wide text-slate-500 sm:text-sm">
            Saldo Saat Ini
          </p>
          <p
            className={cn(
              "mt-1 break-words text-3xl font-bold tracking-tight sm:text-4xl",
              balance < 0 ? "text-red-600" : "text-slate-900"
            )}
          >
            {formatRupiah(balance)}
          </p>
        </div>

        {/* Statistik */}
        <div className="grid grid-cols-2 gap-px border-t border-slate-100 bg-slate-100 sm:grid-cols-4">
          <StatBlock
            label="Pemasukan"
            value={stats.income}
            icon={<ArrowDownLeft className="h-4 w-4" />}
            colorClass="text-emerald-600"
          />
          <StatBlock
            label="Pengeluaran"
            value={stats.expense}
            icon={<ArrowUpRight className="h-4 w-4" />}
            colorClass="text-red-600"
          />
          <StatBlock
            label="Transfer Masuk"
            value={stats.transferIn}
            icon={<ArrowDownLeft className="h-4 w-4" />}
            colorClass="text-blue-600"
          />
          <StatBlock
            label="Transfer Keluar"
            value={stats.transferOut}
            icon={<ArrowUpRight className="h-4 w-4" />}
            colorClass="text-blue-600"
          />
        </div>
      </div>

      {/* Info Detail */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-sm font-semibold text-slate-900">Informasi Akun</h2>
        <div className="space-y-4">
          <InfoRow
            icon={<Wallet className="h-4 w-4" />}
            label="Saldo Awal"
            value={formatRupiah(Number(account.initial_balance))}
          />
          <InfoRow
            icon={<ReceiptText className="h-4 w-4" />}
            label="Total Transaksi"
            value={`${stats.count} transaksi`}
          />
          <InfoRow
            icon={<CalendarDays className="h-4 w-4" />}
            label="Dibuat"
            value={formatDate(account.created_at, "long")}
          />
          <InfoRow
            icon={<Clock className="h-4 w-4" />}
            label="Terakhir Diperbarui"
            value={formatDate(account.updated_at, "long")}
          />
        </div>
      </div>

      {/* Riwayat Transaksi */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <ReceiptText className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-900">
              Riwayat Transaksi
            </h2>
          </div>
          {recent.length > 0 && (
            <Link
              href={`/protected/transactions?account=${account.id}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Lihat Semua <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>

        {recent.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
              <ReceiptText className="h-6 w-6 text-slate-500" />
            </div>
            <p className="mt-3 text-sm font-medium text-slate-900">
              Belum ada transaksi
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Transaksi di akun ini akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recent.map((tx) => {
              const cat = getRelation(tx.category);
              const toAcc = getRelation(tx.to_account);
              const isIncome = tx.type === "income";
              const isTransfer = tx.type === "transfer";
              const TxIcon = isTransfer
                ? ArrowUpRight // asumsi transfer out dari akun ini; bisa juga arrow left
                : isIncome
                  ? ArrowDownLeft
                  : ArrowUpRight;
              const iconClass = isTransfer
                ? "bg-blue-100 text-blue-600"
                : isIncome
                  ? "bg-emerald-100 text-emerald-600"
                  : "bg-red-100 text-red-600";
              const amountColor = isTransfer
                ? "text-blue-600"
                : isIncome
                  ? "text-emerald-600"
                  : "text-red-600";

              return (
                <Link
                  key={tx.id}
                  href={`/protected/transactions/${tx.id}`}
                  className="flex items-center gap-3 px-4 py-3 transition hover:bg-slate-50 sm:px-6"
                >
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", iconClass)}>
                    <TxIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {tx.note || cat?.name || (isTransfer ? "Transfer" : "Transaksi")}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {isTransfer && toAcc ? `Ke ${toAcc.name}` : cat?.name ?? "Tanpa kategori"}
                      {" • "}
                      {formatDate(tx.transaction_date)}
                    </p>
                  </div>
                  <p className={cn("shrink-0 text-sm font-semibold tabular-nums", amountColor)}>
                    {isIncome ? "+" : isTransfer ? "" : "-"}
                    {formatRupiah(Number(tx.amount), true)}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function StatBlock({
  label,
  value,
  icon,
  colorClass,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
}) {
  return (
    <div className="bg-white p-4">
      <div className={cn("flex items-center gap-1.5 text-xs font-medium", colorClass)}>
        {icon}
        <span>{label}</span>
      </div>
      <p className={cn("mt-2 break-words text-sm font-bold tabular-nums", colorClass)}>
        {formatRupiah(value)}
      </p>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="text-slate-400">{icon}</span>
        {label}
      </div>
      <p className="text-right text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}