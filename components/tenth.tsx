"use client";
import { useEffect, useState } from "react";
import NumberFlow from "@number-flow/react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDownLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { CountIn, Pill, spring } from "@/components/motion-kit";
import { Credit, Faq, MobileMenu, concept } from "@/components/kit";

const links = [
  { href: "#how", label: "Cara kerjanya" },
  { href: "#calculator", label: "Kalkulator" },
  { href: "#card", label: "Kartunya" },
  { href: "#pricing", label: "Harga" },
];
const open = () => concept("Terubuk Dev", "Belum ada akun untuk dibuka. Ubah porsinya dan lihat pembagiannya.");
const idr = { style: "currency", currency: "IDR", maximumFractionDigits: 0 } as const;

function Mark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 3a9 9 0 0 1 8.6 6.2L12 12Z" fill="currentColor" />
    </svg>
  );
}

/** Concentric dotted rings behind the card. */
function Rings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-500 -500 1000 1000" aria-hidden="true">
      {[150, 235, 320, 405, 490].map((r, i) => (
        <circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth={i % 2 ? 1.5 : 2.5} strokeDasharray={i % 2 ? "1 9" : "0.1 12"} strokeLinecap="round" />
      ))}
    </svg>
  );
}

function PayCard() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 16 });
  const sy = useSpring(py, { stiffness: 140, damping: 16 });
  const rotateY = useTransform(sx, [0, 1], [-16, 16]);
  const rotateX = useTransform(sy, [0, 1], [12, -12]);
  const gx = useTransform(sx, [0, 1], ["0%", "100%"]);
  const gy = useTransform(sy, [0, 1], ["0%", "100%"]);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, #ffffff3d, transparent 60%)`;

  return (
    <div
      className="card-stage"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      <motion.div className="paycard" style={{ rotateX, rotateY }} aria-hidden="true">
        <motion.span className="paycard-sheen" style={{ background: sheen }} />
        <Rings className="paycard-rings" />
        <p className="paycard-brand">
          <Mark /> terubuk dev
        </p>
        <span className="paycard-chip" />
        <p className="paycard-number">•••• •••• •••• 4410</p>
        <p className="paycard-name">
          Rani Prasetyo <span>12/29</span>
        </p>
      </motion.div>
    </div>
  );
}

const shares = [15, 25, 30];
const payments = [
  { from: "Studio Loma", amount: 1200000 },
  { from: "Brightside Co.", amount: 640000 },
  { from: "Atlas & Finch", amount: 2150000 },
  { from: "Mira Books", amount: 480000 },
  { from: "Northfold", amount: 900000 },
];

function Hero() {
  const [share, setShare] = useState(25);
  const [paid, setPaid] = useState(0);
  const gross = 6400000 + payments.slice(0, paid).reduce((t, p) => t + p.amount, 0);
  const aside = Math.round((gross * share) / 100);
  const last = paid > 0 ? payments[paid - 1] : null;

  useEffect(() => {
    if (paid >= payments.length) return;
    const id = window.setTimeout(() => setPaid((p) => p + 1), paid === 0 ? 1600 : 3000);
    return () => window.clearTimeout(id);
  }, [paid]);

  return (
    <section className="hero" id="top">
      <Rings className="hero-rings" />
      <div className="wrap hero-stack">
        <h1>
          <span className="line-1">Belanjakan yang memang milikmu.</span> <span className="line-2">Sisanya sudah disisihkan.</span>
        </h1>
        <div className="hero-card">
          <div className="tag tag-yours">
            <p>Milikmu untuk dipakai</p>
            <p className="tag-value">
              <NumberFlow value={gross - aside} format={idr} locales="id-ID" />
            </p>
          </div>
          <div className="card-col">
            <div className="feed" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={paid}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25 }}
                >
                  {last ? (
                    <>
                      <ArrowDownLeft size={15} /> {last.from} membayar{" "}
                      <b>{last.amount.toLocaleString("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })}</b>
                    </>
                  ) : (
                    <>Menunggu pembayaran berikutnya</>
                  )}
                </motion.p>
              </AnimatePresence>
            </div>
            <PayCard />
          </div>
          <div className="tag tag-aside">
            <p>Disisihkan untuk pajak</p>
            <p className="tag-value">
              <NumberFlow value={aside} format={idr} locales="id-ID" />
            </p>
          </div>
        </div>
        <div className="hero-foot">
          <p className="hero-sub">
            Terubuk Dev adalah kartu untuk orang yang bekerja untuk dirinya sendiri. Setiap pembayaran dibagi begitu masuk, jadi
            saldo yang kamu lihat adalah saldo yang bebas kamu pakai.
          </p>
          <div className="hero-actions">
            <Button size="lg" onClick={open}>
              Buka akunmu <ArrowRight size={17} />
            </Button>
            <div className="share" role="group" aria-label="Porsi yang disisihkan dari setiap pembayaran">
              <span>Disisihkan</span>
              {shares.map((s) => (
                <button key={s} type="button" aria-pressed={share === s} onClick={() => setShare(s)}>
                  {share === s && <Pill id="share-pill" />}
                  <span>{s}%</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Klien membayarmu", text: "Uangnya masuk ke akun Terubuk Dev seperti transfer biasa. Tidak perlu diberi label, tidak perlu diingat." },
  { title: "Porsi pajakmu pindah", text: "Dalam satu detik, porsi yang kamu pilih masuk ke kantong terpisah yang tidak bisa dijangkau kartu." },
  { title: "Sisanya milikmu", text: "Saldo di kartu sudah bersih dari pajak. Kalau angkanya bilang kamu mampu, berarti memang mampu." },
  { title: "Kantongnya yang bayar tagihan", text: "Saat kantor pajak menagih, uangnya sudah ada di sana. Kamu setujui pembayarannya, lalu lanjut dengan harimu." },
];

function Calculator() {
  const [income, setIncome] = useState(5200000);
  const [share, setShare] = useState(25);
  const monthlyAside = Math.round((income * share) / 100);
  return (
    <div className="calc">
      <div className="calc-form">
        <label htmlFor="income">
          <span>Kamu menagih sekitar</span>
          <b>
            <NumberFlow value={income} format={idr} locales="id-ID" /> sebulan
          </b>
        </label>
        <input
          id="income"
          type="range"
          min={1000000}
          max={15000000}
          step={250000}
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          style={{ "--fill": `${((income - 1000000) / 14000000) * 100}%` } as React.CSSProperties}
        />
        <label htmlFor="share">
          <span>Kamu sisihkan</span>
          <b>
            <NumberFlow value={share} suffix="%" /> darinya
          </b>
        </label>
        <input
          id="share"
          type="range"
          min={10}
          max={40}
          step={1}
          value={share}
          onChange={(e) => setShare(Number(e.target.value))}
          style={{ "--fill": `${((share - 10) / 30) * 100}%` } as React.CSSProperties}
        />
        <p className="fine">Ilustrasi dengan angka karangan. Ini bukan saran pajak.</p>
      </div>
      <div className="calc-result">
        <p>Menunggu di kantong setelah dua belas bulan</p>
        <p className="calc-big">
          <NumberFlow value={monthlyAside * 12} format={idr} locales="id-ID" />
        </p>
        <div className="bar" aria-hidden="true">
          <motion.span animate={{ width: `${100 - share}%` }} transition={spring} />
        </div>
        <dl>
          <div>
            <dt>Milikmu tiap bulan</dt>
            <dd>
              <NumberFlow value={income - monthlyAside} format={idr} locales="id-ID" />
            </dd>
          </div>
          <div>
            <dt>Disisihkan tiap bulan</dt>
            <dd>
              <NumberFlow value={monthlyAside} format={idr} locales="id-ID" />
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

const stats = [
  { value: 1, suffix: " dtk", label: "dari pembayaran sampai terbagi" },
  { value: 4, suffix: "", label: "tenggat setahun, tidak ada yang terlewat" },
  { value: 0, suffix: "", label: "kejutan saat lapor pajak" },
];
const plans = [
  { name: "Terubuk Dev", price: "Gratis", note: "selama kamu mau", features: ["Kartu dan kantong pajak", "Pembagian otomatis tiap pembayaran", "Satu porsi untuk semua penghasilan"], featured: false },
  { name: "Terubuk Dev Plus", price: "Rp49.000", note: "per bulan", features: ["Porsi berbeda per klien", "Struk menempel pada pembayaran", "Pengingat tenggat", "Berkas akhir tahun untuk akuntanmu"], featured: true },
];
const faq = [
  { q: "Porsi berapa yang sebaiknya saya pilih?", a: "Tergantung domisili dan penghasilanmu, jadi tanyakan pada akuntan. Terubuk Dev mengizinkanmu mengubah porsi kapan saja, dan perubahannya berlaku mulai pembayaran berikutnya." },
  { q: "Bisakah saya menarik uang dari kantong?", a: "Bisa, itu uangmu. Terubuk Dev meminta konfirmasi dan menunjukkan berapa yang akan kurang saat tenggat berikutnya." },
  { q: "Penghasilan saya berubah tiap bulan. Apakah itu masalah?", a: "Tidak. Pembagiannya porsi dari tiap pembayaran, bukan jumlah tetap, jadi bulan sepi menyisihkan lebih sedikit dan bulan ramai lebih banyak." },
  { q: "Kartunya bisa dipakai di mana saja?", a: "Dalam konsep ini, ini kartu debit biasa yang jalan online, di toko, dan di dompet ponsel." },
  { q: "Apakah Terubuk Dev bank sungguhan?", a: "Bukan. Halaman ini konsep desain. Kartu, orang, dan semua angkanya karangan, dan tidak ada yang merupakan saran keuangan." },
];

export default function TerubukDev() {
  const [menu, setMenu] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Lewati ke konten
      </a>
      <header className="header">
        <div className="wrap header-in">
          <a href="#top" className="brand">
            <Mark /> terubuk dev
          </a>
          <nav className="nav-links" aria-label="Utama">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <button type="button" className="text-button nav-extra" onClick={open}>
              Masuk
            </button>
            <Button size="sm" className="nav-extra" onClick={open}>
              Ambil kartunya
            </Button>
            <button type="button" className="menu-button" aria-label="Buka menu" onClick={() => setMenu(true)}>
              <span />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        open={menu}
        onOpenChange={setMenu}
        name="Terubuk Dev"
        tagline="Belanjakan yang memang milikmu."
        links={links}
        cta="Ambil kartunya"
        onCta={open}
      />

      <main id="main">
        <Hero />

        <section className="band">
          <div className="wrap">
            <blockquote>
              <p>“Dulu saya baru tahu utang pajak saya bulan April. Sekarang saya tahu mana yang milik saya setiap Jumat.”</p>
              <footer>Rani Prasetyo, ilustrator, bekerja sendiri sejak 2021</footer>
            </blockquote>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>
                    <CountIn value={s.value} suffix={s.suffix} />
                  </dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <div className="head">
              <h2>Apa yang terjadi saat kamu dibayar</h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="calculator">
          <div className="wrap">
            <div className="head">
              <h2>Lihat pembagiannya dengan angkamu sendiri</h2>
            </div>
            <Calculator />
          </div>
        </section>

        <section className="section" id="card">
          <div className="wrap">
            <div className="head split">
              <h2>Kartu yang hanya tahu bagian milikmu</h2>
              <p className="lede">Kantong pajak tinggal di sebelah akunmu, di luar jangkauan kartu. Sisanya bekerja seperti kartu yang sudah kamu bawa.</p>
            </div>
            <div className="bento">
              <article className="tile tile-wide">
                <div>
                  <h3>Satu saldo, dan itu jujur</h3>
                  <p>Tanpa hitung-hitungan di kasir. Angka di layar sudah dipotong pajak.</p>
                </div>
                <div className="mini-balance" aria-hidden="true">
                  <p>Milikmu untuk dipakai</p>
                  <p className="mini-big">Rp4.027.000</p>
                  <ul>
                    <li>
                      Toko Kertas Linseed <span>−Rp86.000</span>
                    </li>
                    <li>
                      Kereta ke Bandung <span>−Rp42.000</span>
                    </li>
                    <li>
                      Studio Loma <span className="in">+Rp900.000</span>
                    </li>
                  </ul>
                </div>
              </article>
              <article className="tile tile-deep">
                <h3>Tenggat, tiga minggu lebih awal</h3>
                <p>Terubuk Dev memberi tahu apa yang harus dibayar, kapan, dan apakah kantongnya cukup.</p>
                <ul className="dates" aria-hidden="true">
                  {["15 Apr", "15 Jun", "15 Sep", "15 Jan"].map((d, i) => (
                    <li key={d} data-done={i < 2}>
                      {i < 2 ? <Check size={13} strokeWidth={3} /> : null}
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="tile">
                <h3>Struk tetap menempel pada pembayarannya</h3>
                <p>Foto di kasir. Terubuk Dev melampirkannya ke baris yang tepat, jadi catatan pengeluaran siap saat kamu butuh.</p>
              </article>
              <article className="tile">
                <h3>Satu berkas untuk akuntanmu</h3>
                <p>Penghasilan, sisihan, dan pengeluaran setahun, diekspor dalam satu lembar kerja.</p>
              </article>
              <article className="tile">
                <h3>Porsi berbeda per klien</h3>
                <p>Sisihkan lebih banyak dari klien yang membayar bruto, lebih sedikit dari yang memotong pajak.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="pricing">
          <div className="wrap pricing">
            <div className="head">
              <h2>Gratis untuk membagi. Sedikit lagi untuk tetap rapi.</h2>
              <p className="lede">Harga dikarang untuk konsep ini. Tidak ada yang ditagih.</p>
            </div>
            <div className="plans">
              {plans.map((p) => (
                <article className="plan" key={p.name} data-featured={p.featured}>
                  <p className="plan-name">{p.name}</p>
                  <p className="price">
                    {p.price} <span>{p.note}</span>
                  </p>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>
                        <Check size={15} strokeWidth={2.6} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button variant={p.featured ? "default" : "outline"} onClick={open}>
                    {p.featured ? "Mulai dengan Plus" : "Ambil kartunya"}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap faq-grid">
            <div className="head">
              <h2>Sebelum kamu tanya akuntan</h2>
            </div>
            <Faq items={faq} />
          </div>
        </section>

        <section className="closing">
          <Rings className="closing-rings" />
          <div className="wrap">
            <h2>Ketahui milikmu setiap Jumat.</h2>
            <Button size="lg" onClick={open}>
              Buka akunmu <ArrowRight size={17} />
            </Button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <a href="#top" className="brand">
              <Mark /> terubuk dev
            </a>
            <nav aria-label="Footer">
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <Credit slug="tenth" name="Terubuk Dev" note="Kartu, orang, dan angkanya karangan, dan tidak ada yang merupakan saran keuangan." />
        </div>
      </footer>
      <Toaster />
    </MotionConfig>
  );
}
