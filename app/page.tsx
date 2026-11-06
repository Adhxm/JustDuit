import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  CreditCard,
  PiggyBank,
  Repeat,
  ChartNoAxesCombined,
  Tags,
  ReceiptText,
  ShieldCheck,
  Check,
  Menu,
  X,
  ChevronRight,
  Plus,
  TrendingUp,
  MoreHorizontal,
  CalendarDays,
  Sparkles,
  Target,
  CircleDollarSign,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

// TAMBAHKAN BARIS INI
export const instant = false;

export default async function LandingPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const features = [
    {
      icon: ReceiptText,
      title: "Riwayat Transaksi",
      description:
        "Catat dan pantau seluruh pemasukan serta pengeluaran. Temukan transaksi dengan mudah melalui pencarian dan filter periode.",
      color: "bg-blue-50 text-blue-600",
      number: "01",
    },
    {
      icon: Repeat,
      title: "Auto Debit",
      description:
        "Kelola tagihan rutin seperti listrik, internet, cicilan, dan langganan agar tidak ada pembayaran yang terlewat.",
      color: "bg-violet-50 text-violet-600",
      number: "02",
    },
    {
      icon: PiggyBank,
      title: "Tabungan",
      description:
        "Buat target tabungan berdasarkan impianmu. Pantau jumlah terkumpul dan progres pencapaian setiap target.",
      color: "bg-emerald-50 text-emerald-600",
      number: "03",
    },
    {
      icon: Target,
      title: "Budgeting",
      description:
        "Tetapkan batas pengeluaran untuk setiap kategori. Ketahui seberapa banyak anggaran yang sudah digunakan.",
      color: "bg-orange-50 text-orange-600",
      number: "04",
    },
    {
      icon: Wallet,
      title: "Akun & Dompet",
      description:
        "Buat beberapa akun pencatatan seperti uang tunai, rekening bank, maupun kartu debit dalam satu tempat.",
      color: "bg-sky-50 text-sky-600",
      number: "05",
    },
    {
      icon: Tags,
      title: "Kategori Keuangan",
      description:
        "Kelompokkan pemasukan dan pengeluaran sesuai kebutuhan. Kategori juga digunakan untuk mengatur anggaran.",
      color: "bg-pink-50 text-pink-600",
      number: "06",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Laporan Keuangan",
      description:
        "Analisis pemasukan, pengeluaran, dan arus kas melalui laporan bulanan maupun periode yang kamu tentukan.",
      color: "bg-amber-50 text-amber-600",
      number: "07",
    },
  ];

  const wallets = [
    { name: "Cash", type: "Tunai", balance: "Rp 850.000", icon: Wallet, color: "bg-orange-100 text-orange-600" },
    { name: "BCA", type: "Bank", balance: "Rp 4.250.000", icon: CreditCard, color: "bg-blue-100 text-blue-600" },
    { name: "Tabungan", type: "Simpanan", balance: "Rp 2.000.000", icon: PiggyBank, color: "bg-emerald-100 text-emerald-600" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fafbf9] text-[#20251f] selection:bg-emerald-200">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo_app.png"
              alt="JustDuit Logo"
              width={42}
              height={42}
              className="h-10 w-10 object-contain"
              priority
            />
            <span className="text-[23px] font-extrabold tracking-tight text-[#20251f]">
              just<span className="text-emerald-600">duit</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            <Link href="#fitur" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              Fitur
            </Link>
            <Link href="#cara-kerja" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              Cara Kerja
            </Link>
            <Link href="/terms" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">Syarat & Ketentuan</Link>
            <Link href="#tentang" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              Tentang
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/protected"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Dashboard <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="hidden px-3 py-2 text-sm font-semibold text-gray-700 transition hover:text-emerald-600 sm:block"
                >
                  Masuk
                </Link>
                <Link
                  href="/auth/sign-up"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  Mulai Gratis <ArrowRight size={15} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pb-28 lg:pt-32">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-emerald-100/60 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 top-80 h-[400px] w-[400px] rounded-full bg-teal-100/40 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.05fr]">

          {/* Hero text */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
              <Sparkles size={14} />
              Personal Finance Management
            </div>

            <h1 className="max-w-2xl text-[42px] font-extrabold leading-[1.12] tracking-[-2px] text-[#20251f] sm:text-5xl lg:text-[62px]">
              Uangmu, kendalimu.
              <span className="mt-2 block text-emerald-600">
                Hidup lebih terencana.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
              Kelola seluruh keuangan pribadi dalam satu tempat. Catat transaksi,
              atur pengeluaran, pantau tabungan, dan pahami ke mana uangmu pergi
              bersama JustDuit.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={user ? "/protected" : "/auth/sign-up"}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-emerald-600 px-8 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                {user ? "Buka Dashboard" : "Mulai Kelola Keuangan"}
                <ArrowRight size={18} />
              </Link>

              {!user && (
                <Link
                  href="/auth/login"
                  className="inline-flex h-14 items-center justify-center rounded-2xl border border-gray-200 bg-white px-8 text-sm font-bold text-gray-700 transition hover:border-emerald-300 hover:bg-emerald-50"
                >
                  Sudah Punya Akun?
                </Link>
              )}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-gray-500">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-emerald-600" />
                Mudah digunakan
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-emerald-600" />
                Data keuangan terorganisir
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-emerald-600" />
                Kelola secara mandiri
              </span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative mx-auto w-full max-w-[570px]">

            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-emerald-200/40 blur-3xl" />

            <div className="relative rounded-[26px] border border-gray-200/80 bg-white p-4 shadow-[0_25px_80px_-25px_rgba(15,50,30,0.20)] sm:p-6">

              {/* Preview header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/logo_app.png"
                    alt="JustDuit"
                    width={30}
                    height={30}
                    className="h-8 w-8 object-contain"
                  />
                  <div>
                    <p className="text-sm font-extrabold">JustDuit</p>
                    <p className="text-[10px] text-gray-400">Financial Overview</p>
                  </div>
                </div>
                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold text-emerald-700">
                  Monthly Overview
                </span>
              </div>

              {/* Balance */}
              <div className="mt-5 rounded-2xl bg-[#172c22] p-5 text-white sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-emerald-100/70">Total Saldo</p>
                  <MoreHorizontal size={19} className="text-emerald-100/70" />
                </div>

                <p className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Rp 7.100.000
                </p>

                <div className="mt-5 flex gap-8">
                  <div>
                    <p className="flex items-center gap-1 text-[10px] text-emerald-100/70">
                      <ArrowDownRight size={13} /> Pemasukan
                    </p>
                    <p className="mt-1 text-sm font-bold">Rp 5.500.000</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[10px] text-emerald-100/70">
                      <ArrowUpRight size={13} /> Pengeluaran
                    </p>
                    <p className="mt-1 text-sm font-bold">Rp 2.400.000</p>
                  </div>
                </div>
              </div>

              {/* Wallet list */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold">Akun & Dompet</p>
                  <span className="text-[10px] font-semibold text-emerald-600">Lihat Semua</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {wallets.map((wallet) => {
                    const Icon = wallet.icon;
                    return (
                      <div key={wallet.name} className="rounded-xl border border-gray-100 p-3">
                        <div className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${wallet.color}`}>
                          <Icon size={16} />
                        </div>
                        <p className="text-[11px] font-bold">{wallet.name}</p>
                        <p className="mt-1 text-[9px] text-gray-400">{wallet.type}</p>
                        <p className="mt-2 truncate text-[10px] font-bold text-gray-700">{wallet.balance}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Transaction */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold">Transaksi Terbaru</p>
                  <span className="text-[10px] text-emerald-600">Lihat Semua</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <TrendingUp size={17} />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Gaji Bulanan</p>
                        <p className="text-[10px] text-gray-400">Pemasukan · Hari ini</p>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-emerald-600">+Rp 5.000.000</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                        <ReceiptText size={17} />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Belanja Bulanan</p>
                        <p className="text-[10px] text-gray-400">Pengeluaran · Kemarin</p>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-gray-700">-Rp 750.000</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <CreditCard size={17} />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Bayar Internet</p>
                        <p className="text-[10px] text-gray-400">Auto Debit · 2 hari lalu</p>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-gray-700">-Rp 350.000</p>
                  </div>
                </div>
              </div>

              {/* Bottom indicator */}
              <div className="mt-6 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-600" />
                  <p className="text-[10px] font-semibold text-emerald-800">
                    Keuangan lebih terorganisir
                  </p>
                </div>
                <Sparkles size={15} className="text-emerald-600" />
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <PiggyBank size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Target Tabungan</p>
                  <p className="text-sm font-extrabold">75% Tercapai</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 w-40 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full w-3/4 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / INTRO */}
      <section className="border-y border-gray-100 bg-white px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 text-center sm:grid-cols-3">
          <div>
            <div className="mb-2 flex justify-center">
              <Wallet className="text-emerald-600" size={23} />
            </div>
            <p className="font-bold">Semua dalam satu tempat</p>
            <p className="mt-1 text-sm text-gray-500">Pusat pencatatan keuangan pribadimu.</p>
          </div>
          <div>
            <div className="mb-2 flex justify-center">
              <Target className="text-emerald-600" size={23} />
            </div>
            <p className="font-bold">Lebih terencana</p>
            <p className="mt-1 text-sm text-gray-500">Kontrol anggaran dan target tabungan.</p>
          </div>
          <div>
            <div className="mb-2 flex justify-center">
              <ChartNoAxesCombined className="text-emerald-600" size={23} />
            </div>
            <p className="font-bold">Lebih mudah dianalisis</p>
            <p className="mt-1 text-sm text-gray-500">Pahami kebiasaan keuanganmu.</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="fitur" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-600">
              Fitur JustDuit
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Semua yang kamu butuhkan,
              <span className="text-emerald-600"> ada di sini.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              Tidak perlu berpindah-pindah aplikasi untuk mengelola keuangan.
              JustDuit menyediakan berbagai fitur untuk membantumu mengatur
              uang dengan lebih terstruktur.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.color}`}>
                      <Icon size={23} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-gray-300">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-600 opacity-0 transition group-hover:opacity-100">
                    Kelola keuangan <ChevronRight size={15} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WALLET EXPLANATION */}
      <section id="cara-kerja" className="scroll-mt-24 bg-[#172c22] px-5 py-24 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-400">
              Akun & Dompet
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Satu tempat untuk
              <span className="text-emerald-400"> semua sumber uangmu.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-300 sm:text-base">
              Punya uang tunai, beberapa rekening bank, dan kartu debit?
              Buat semuanya sebagai akun pencatatan di JustDuit.
              Kamu bisa mengetahui saldo masing-masing akun dan mencatat
              transaksi sesuai sumber uang yang digunakan.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Buat akun sesuai kebutuhanmu.",
                "Catat saldo masing-masing akun.",
                "Pilih akun saat mencatat transaksi.",
                "Pantau total saldo seluruh akun.",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-gray-200">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Check size={14} />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-9 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-400" />
              <p className="text-xs leading-6 text-gray-300">
                JustDuit tidak terhubung langsung dengan rekening bank,
                kartu debit, maupun dompet digital. Semua saldo dan transaksi
                dicatat secara mandiri oleh pengguna di database JustDuit.
              </p>
            </div>
          </div>

          {/* Wallet visual */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Daftar Akun</p>
                <p className="mt-1 text-xs text-gray-400">Contoh pencatatan akunmu</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <Plus size={18} />
              </div>
            </div>

            <div className="space-y-3">
              {[
                { name: "Uang Tunai", type: "Cash", balance: "Rp 850.000", icon: Wallet, color: "bg-orange-500/15 text-orange-400" },
                { name: "BCA", type: "Bank", balance: "Rp 4.250.000", icon: CreditCard, color: "bg-blue-500/15 text-blue-400" },
                { name: "Mandiri", type: "Bank", balance: "Rp 1.500.000", icon: CreditCard, color: "bg-yellow-500/15 text-yellow-400" },
                { name: "Dompet Lainnya", type: "E-Wallet (pencatatan)", balance: "Rp 500.000", icon: CircleDollarSign, color: "bg-purple-500/15 text-purple-400" },
              ].map((account) => {
                const Icon = account.icon;
                return (
                  <div key={account.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${account.color}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{account.name}</p>
                        <p className="mt-1 text-[10px] text-gray-400">{account.type}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold">{account.balance}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-emerald-500/10 p-5">
              <p className="text-xs text-emerald-300">Total Saldo Seluruh Akun</p>
              <p className="mt-2 text-3xl font-extrabold">Rp 7.100.000</p>
              <p className="mt-2 text-[10px] text-gray-400">
                Ilustrasi saldo dari akun yang dicatat secara manual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REPORT SECTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div className="order-2 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/40 sm:p-8 lg:order-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Laporan Keuangan</p>
                <p className="mt-1 text-xs text-gray-400">Ringkasan periode tertentu</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2 text-xs font-semibold">
                <CalendarDays size={14} className="text-emerald-600" />
                Bulanan
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50 p-4">
                <p className="text-xs text-gray-500">Total Pemasukan</p>
                <p className="mt-2 text-lg font-extrabold text-emerald-700">Rp 5,5 jt</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-600">
                  <ArrowDownRight size={13} /> Pemasukan
                </p>
              </div>
              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-xs text-gray-500">Total Pengeluaran</p>
                <p className="mt-2 text-lg font-extrabold text-orange-700">Rp 2,4 jt</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-orange-600">
                  <ArrowUpRight size={13} /> Pengeluaran
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-bold">Arus Kas</p>
              <div className="mt-5 flex h-36 items-end justify-between gap-3 border-b border-gray-100 px-2">
                {[
                  ["Jan", 45, 25],
                  ["Feb", 75, 40],
                  ["Mar", 55, 30],
                  ["Apr", 90, 45],
                  ["Mei", 65, 35],
                  ["Jun", 100, 50],
                ].map(([month, income, expense]) => (
                  <div key={String(month)} className="flex h-full flex-1 flex-col items-center justify-end">
                    <div className="flex h-[115px] w-full items-end justify-center gap-1">
                      <div className="w-3 rounded-t-md bg-emerald-500" style={{ height: `${income}%` }} />
                      <div className="w-3 rounded-t-md bg-orange-300" style={{ height: `${expense}%` }} />
                    </div>
                    <p className="mt-2 text-[10px] text-gray-400">{month}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center gap-5">
                <span className="flex items-center gap-2 text-[10px] text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> Pemasukan
                </span>
                <span className="flex items-center gap-2 text-[10px] text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-orange-300" /> Pengeluaran
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-600">
              Laporan & Analisis
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Kenali pola keuanganmu,
              <span className="text-emerald-600"> ambil keputusan lebih baik.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-gray-500 sm:text-base">
              Jangan hanya mencatat uang masuk dan keluar. Pahami kebiasaan
              pengeluaranmu melalui laporan yang membantu mengevaluasi kondisi
              keuangan dari waktu ke waktu.
            </p>

            <div className="mt-8 space-y-5">
              {[
                ["Ringkasan pemasukan dan pengeluaran", "Ketahui total uang yang masuk dan keluar."],
                ["Analisis berdasarkan kategori", "Temukan kategori pengeluaran terbesar."],
                ["Filter periode laporan", "Pilih laporan bulanan atau rentang tanggal tertentu."],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Check size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-1 text-xs leading-6 text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="tentang" className="px-5 pb-24 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-emerald-600 px-7 py-16 text-center text-white sm:px-12 sm:py-20">

          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border-[40px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full border-[50px] border-white/5" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Sparkles size={27} />
            </div>

            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
              Mulai perjalanan keuangan yang lebih terencana.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-emerald-50 sm:text-base">
              Kelola uang dengan lebih sadar, atur pengeluaran, dan wujudkan
              target finansialmu bersama JustDuit.
            </p>

            <Link
              href={user ? "/protected" : "/auth/sign-up"}
              className="mt-9 inline-flex h-14 items-center gap-3 rounded-2xl bg-white px-8 text-sm font-bold text-emerald-700 shadow-lg transition hover:-translate-y-1 hover:bg-emerald-50"
            >
              {user ? "Kembali ke Dashboard" : "Mulai Gunakan JustDuit"}
              <ArrowRight size={18} />
            </Link>

            <p className="mt-5 text-xs text-emerald-100">
              Kelola keuanganmu, mulai dari sekarang.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo_app.png"
              alt="JustDuit"
              width={34}
              height={34}
              className="h-8 w-8 object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight">
              just<span className="text-emerald-600">duit</span>
            </span>
          </Link>

          <p className="text-center text-xs text-gray-400">
            © {new Date().getFullYear()} JustDuit. Personal Finance Management.
          </p>

          <div className="flex items-center gap-5 text-xs font-medium text-gray-500">
            <Link href="#fitur" className="transition hover:text-emerald-600">Fitur</Link>
            <Link href="/terms" className="transition hover:text-emerald-600">Syarat & Ketentuan</Link>
            <Link href="/auth/login" className="transition hover:text-emerald-600">Masuk</Link>
            <Link href="/auth/sign-up" className="transition hover:text-emerald-600">Daftar</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
