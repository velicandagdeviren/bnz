import { useState } from "react";
import SplashScreen from "./SplashScreen";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone, MapPin, Star, Wifi, Car, Coffee, Plane, Wind, Shirt, Clock,
  MessageCircle, Menu, X, ChevronDown, Calendar, Users, Mail, Send, Check,
} from "lucide-react";

import exterior from "@/assets/exterior.asset.json";
import roomDouble from "@/assets/room-double.asset.json";
import roomTwin from "@/assets/room-twin.asset.json";
import roomFamily from "@/assets/room-family.asset.json";
import terrace from "@/assets/terrace.asset.json";

const PHONE = "+90 505 055 02 34";
const PHONE_TEL = "+905050550234";
const WA = "https://wa.me/905050550234";
const ADDRESS = "Yavuz Selim Mah. Kıbrıs Cad. No:33, 34540 Arnavutköy / İstanbul";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const nav = [
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#odalar", label: "Odalar" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#galeri", label: "Galeri" },
  { href: "#konum", label: "Konum" },
  { href: "#iletisim", label: "İletişim" },
];

export default function HotelLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SplashScreen />
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Rooms />
      <Services />
      <Gallery />
      <Location />
      <Reviews />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-display text-xl lg:text-2xl font-bold text-navy">BZN</span>
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground hidden sm:block">
            Airport Hotel
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${PHONE_TEL}`} className="hidden sm:flex items-center gap-2 text-sm font-medium text-navy hover:text-gold transition">
            <Phone size={16} /> {PHONE}
          </a>
          <a href="#iletisim" className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-gold text-gold-foreground text-sm font-semibold hover:brightness-95 transition shadow-sm">
            Rezervasyon
          </a>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menü">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
            className="lg:hidden overflow-hidden border-t border-border bg-background">
            <div className="px-5 py-4 flex flex-col gap-3">
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 text-foreground/80">
                  {n.label}
                </a>
              ))}
              <a href="#iletisim" onClick={() => setOpen(false)} className="mt-2 inline-flex justify-center items-center px-5 py-3 rounded-full bg-gold text-gold-foreground font-semibold">
                Rezervasyon Yap
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={exterior.url} alt="BZN Airport Hotel bina dış cephesi" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/55 to-navy/85" />
      </div>
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-28 pb-20 w-full">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-3xl text-white">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur text-xs uppercase tracking-[0.2em]">
            <Plane size={14} className="text-gold" /> İstanbul Havalimanı Yakını
          </span>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05]">
            İstanbul Havalimanına <br />
            <span className="text-gradient-gold">Dakikalar Uzaklıkta</span> <br />
            Konforlu Konaklama
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
            Ücretsiz kahvaltı, ücretsiz otopark ve sıcak misafirperverlik ile yorgun
            yolculuklarınızı huzurlu bir mola noktasına dönüştürüyoruz.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a href="#iletisim" className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-full bg-gold text-gold-foreground font-semibold shadow-lg hover:scale-[1.02] transition">
              <Calendar size={18} /> Rezervasyon Yap
            </a>
            <a href={`tel:${PHONE_TEL}`} className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-full bg-white/10 border border-white/30 backdrop-blur text-white font-semibold hover:bg-white/20 transition">
              <Phone size={18} /> Hemen Ara
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-sm">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}
            </div>
            <span className="text-white/80"><strong className="text-white">4.7/5</strong> · 1396+ misafir yorumu</span>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70">
        <ChevronDown className="animate-bounce" />
      </div>
    </section>
  );
}

/* ---------------- TRUST ---------------- */
function TrustBar() {
  const items = [
    { icon: Star, label: "4.7/5 Puan", sub: "Misafir memnuniyeti" },
    { icon: MessageCircle, label: "1396+ Yorum", sub: "Doğrulanmış" },
    { icon: Coffee, label: "Ücretsiz Kahvaltı", sub: "Her sabah taze" },
    { icon: Car, label: "Ücretsiz Otopark", sub: "Güvenli alan" },
    { icon: Wifi, label: "Ücretsiz Wi-Fi", sub: "Yüksek hız" },
    { icon: Plane, label: "Havalimanı Erişimi", sub: "Dakikalar içinde" },
  ];
  return (
    <section className="border-y border-border bg-secondary/50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <div className="shrink-0 w-11 h-11 rounded-full bg-navy text-white grid place-items-center">
              <it.icon size={18} className="text-gold" />
            </div>
            <div>
              <div className="text-sm font-semibold text-navy leading-tight">{it.label}</div>
              <div className="text-xs text-muted-foreground">{it.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section id="hakkimizda" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fadeUp}>
          <SectionLabel>Hakkımızda</SectionLabel>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            İstanbul'un kalbinde, <span className="text-gradient-gold">sıcak bir karşılama</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            BZN Airport Hotel, İstanbul Havalimanı'na sadece birkaç dakikalık mesafede,
            Arnavutköy'ün huzurlu bir köşesinde konuklarını ağırlamaktadır. Transit
            yolculuklarınız, iş seyahatleriniz veya İstanbul keşfiniz için tasarlanmış
            modern odalarımız; konfor, sessizlik ve estetiği bir araya getirir.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Zengin açık büfe kahvaltımız, ücretsiz otoparkımız ve 7/24 resepsiyonumuzla
            ev rahatlığında bir konaklama vaat ediyoruz. Misafirperverlik bizim için
            bir hizmet değil, bir gelenektir.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              { v: "4.7", l: "Puan" },
              { v: "1396+", l: "Yorum" },
              { v: "10 dk", l: "Havalimanına" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl font-bold text-navy">{s.v}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
          <div className="absolute -inset-3 bg-gold/20 rounded-3xl rotate-2" />
          <img src={terrace.url} alt="Hotel terası ve İstanbul manzarası"
            className="relative rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover" />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-xs hidden sm:block">
            <div className="flex items-center gap-2 text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
            </div>
            <p className="mt-2 text-sm text-navy font-medium leading-snug">
              "Havalimanına çok yakın, kahvaltısı muhteşem, personel çok ilgili."
            </p>
            <p className="mt-2 text-xs text-muted-foreground">— Doğrulanmış misafir</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- ROOMS ---------------- */
function Rooms() {
  const rooms = [
    {
      img: roomDouble.url,
      title: "Standart Çift Kişilik Oda",
      desc: "Modern dekor, lüks yatak ve sessiz bir konaklama deneyimi.",
      capacity: "2 Misafir",
      size: "20 m²",
      price: "₺ Talep üzerine",
      features: ["Çift kişilik yatak", "Klima", "Akıllı TV", "Mini bar"],
    },
    {
      img: roomTwin.url,
      title: "Deluxe Üç Kişilik Oda",
      desc: "Geniş çalışma alanı ve ek yatak ile aile ya da iş seyahatleri için ideal.",
      capacity: "3 Misafir",
      size: "26 m²",
      price: "₺ Talep üzerine",
      features: ["1 çift + 1 tek yatak", "Çalışma masası", "Su ısıtıcısı", "Banyo amenities"],
    },
    {
      img: roomFamily.url,
      title: "Aile Süiti",
      desc: "Geniş, ferah ve aile dostu — uzun konaklamalar için tasarlandı.",
      capacity: "4 Misafir",
      size: "32 m²",
      price: "₺ Talep üzerine",
      features: ["2 çift yatak", "Aile dostu", "Geniş dolap", "Şehir manzarası"],
    },
  ];
  return (
    <section id="odalar" className="py-24 lg:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel>Odalarımız</SectionLabel>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Her yolculuğa uygun <span className="text-gradient-gold">konfor</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Modern tasarım, kaliteli yatak takımları ve düşünülmüş tüm detaylar ile huzurlu bir konaklama.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {rooms.map((r, i) => (
            <motion.article key={r.title} initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-semibold text-navy">
                  {r.size} · {r.capacity}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-navy">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {r.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-foreground/80">
                      <Check size={14} className="text-gold shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center justify-between pt-5 border-t border-border">
                  <div>
                    <div className="text-xs text-muted-foreground">Gecelik</div>
                    <div className="font-display text-lg font-bold text-navy">{r.price}</div>
                  </div>
                  <a href="#iletisim" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-navy text-white text-sm font-medium hover:bg-gold hover:text-gold-foreground transition">
                    Rezerve Et
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function Services() {
  const items = [
    { icon: Coffee, t: "Ücretsiz Kahvaltı", d: "Zengin açık büfe ile güne enerjik başlayın.", tag: "Her sabah" },
    { icon: Plane, t: "Havalimanı Transferi", d: "İstanbul Havalimanı için transfer hizmeti.", tag: "On Request" },
    { icon: Car, t: "Ücretsiz Otopark", d: "Geniş, güvenli ve aydınlatmalı park alanı.", tag: "7/24" },
    { icon: Wifi, t: "Yüksek Hız Wi-Fi", d: "Tüm alanlarda kesintisiz yüksek hızlı internet.", tag: "Ücretsiz" },
    { icon: Clock, t: "7/24 Resepsiyon", d: "Her saat profesyonel ve güleryüzlü destek.", tag: "Daima Açık" },
    { icon: Wind, t: "Bireysel Klima", d: "Her odada bağımsız iklim kontrol sistemi.", tag: "Konfor" },
    { icon: Shirt, t: "Çamaşır Hizmeti", d: "Uzun konaklamalar için pratik çamaşır çözümü.", tag: "Express" },
    { icon: MapPin, t: "Merkezi Konum", d: "IST Havalimanına ve şehre kolay erişim.", tag: "~10 dk" },
  ];
  return (
    <section id="hizmetler" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_oklch(0.97_0.01_85_/_0.6),_transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel>Hizmetlerimiz</SectionLabel>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.05]">
              Konaklamanızı <span className="text-gradient-gold">özel</span> kılan detaylar
            </h2>
          </div>
          <p className="lg:max-w-sm text-muted-foreground leading-relaxed">
            Her detay; konforunuz, güvenliğiniz ve dinlenme keyfiniz için özenle düşünüldü.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden border border-border shadow-sm">
          {items.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="group relative bg-card p-7 lg:p-8 hover:bg-navy transition-colors duration-500"
            >
              <div className="absolute top-5 right-5 text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full border border-border text-muted-foreground group-hover:border-gold/50 group-hover:text-gold transition-colors">
                {s.tag}
              </div>
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 text-gold grid place-items-center ring-1 ring-gold/20 group-hover:from-gold group-hover:to-gold/80 group-hover:text-navy group-hover:ring-gold transition-all duration-500">
                <s.icon size={24} strokeWidth={1.8} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy group-hover:text-white transition-colors">
                {s.t}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed group-hover:text-white/70 transition-colors">
                {s.d}
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-gold opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
                Detay <span aria-hidden>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALLERY ---------------- */
function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const imgs = [
    { src: exterior.url, alt: "Hotel dış cephe", label: "Dış Cephe", cat: "Mimari" },
    { src: terrace.url, alt: "Manzaralı teras", label: "Teras & Manzara", cat: "Ortak Alan" },
    { src: roomDouble.url, alt: "Çift kişilik oda", label: "Çift Kişilik Oda", cat: "Konaklama" },
    { src: roomTwin.url, alt: "Deluxe oda", label: "Deluxe Oda", cat: "Konaklama" },
    { src: roomFamily.url, alt: "Aile süiti", label: "Aile Süiti", cat: "Konaklama" },
  ];
  const next = () => setActive((a) => (a === null ? 0 : (a + 1) % imgs.length));
  const prev = () => setActive((a) => (a === null ? 0 : (a - 1 + imgs.length) % imgs.length));

  return (
    <section id="galeri" className="relative py-24 lg:py-32 bg-navy text-white overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(circle_at_20%_10%,_oklch(0.76_0.13_85_/_0.25),_transparent_45%),radial-gradient(circle_at_80%_90%,_oklch(0.45_0.1_265_/_0.4),_transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
              <span className="h-px w-8 bg-gold" /> Galeri
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.05]">
              Otelimizden <span className="text-gradient-gold">kareler</span>
            </h2>
            <p className="mt-4 text-white/70 max-w-md">
              Mekanımızı, odalarımızı ve İstanbul'un huzurlu köşesindeki atmosferi keşfedin.
            </p>
          </div>
          <div className="text-sm text-white/60">{imgs.length} fotoğraf · Tam ekran görüntüleme</div>
        </div>

        <div className="mt-12 grid grid-cols-12 grid-rows-2 gap-3 sm:gap-4 h-[520px] sm:h-[640px]">
          {[
            "col-span-12 sm:col-span-7 row-span-2",
            "col-span-6 sm:col-span-5 row-span-1",
            "col-span-6 sm:col-span-3 row-span-1",
            "col-span-6 sm:col-span-2 row-span-1",
            "col-span-12 sm:col-span-5 row-span-1 hidden sm:block",
          ].map((cls, i) => {
            const im = imgs[i];
            return (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className={`${cls} group relative overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold`}
              >
                <img
                  src={im.src}
                  alt={im.alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1400ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-left translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-gold/90">{im.cat}</div>
                  <div className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">{im.label}</div>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur border border-white/20 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Plane size={14} className="rotate-45 text-white" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-navy/95 backdrop-blur-md grid place-items-center p-5"
            onClick={() => setActive(null)}
          >
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full"
            >
              <img src={imgs[active].src} alt={imgs[active].alt}
                className="w-full max-h-[82dvh] object-contain rounded-2xl shadow-2xl" />
              <div className="mt-4 flex items-center justify-between text-white">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-gold/90">{imgs[active].cat}</div>
                  <div className="font-display text-xl">{imgs[active].label}</div>
                </div>
                <div className="text-sm text-white/60">{active + 1} / {imgs.length}</div>
              </div>
            </motion.div>
            <button onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-gold hover:text-navy text-white grid place-items-center border border-white/20 transition"
              aria-label="Önceki">‹</button>
            <button onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-gold hover:text-navy text-white grid place-items-center border border-white/20 transition"
              aria-label="Sonraki">›</button>
            <button onClick={() => setActive(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center border border-white/20"
              aria-label="Kapat"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- LOCATION ---------------- */
function Location() {
  return (
    <section id="konum" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionLabel>Konum</SectionLabel>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            İstanbul Havalimanı'na <span className="text-gradient-gold">dakikalar</span> uzaklıkta
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Arnavutköy'deki stratejik konumumuz sayesinde transit yolculuklarınızda
            zaman kaybetmeden konforlu bir mola verebilirsiniz.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              ["İstanbul Havalimanı (IST)", "~10 dk"],
              ["Arnavutköy Merkez", "~5 dk"],
              ["Taksim", "~45 dk"],
              ["Sultanahmet", "~50 dk"],
            ].map(([p, t]) => (
              <li key={p} className="flex items-center justify-between p-4 rounded-xl bg-secondary/60 border border-border">
                <span className="flex items-center gap-3 text-navy font-medium">
                  <MapPin size={18} className="text-gold" /> {p}
                </span>
                <span className="text-sm font-semibold text-gold">{t}</span>
              </li>
            ))}
          </ul>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
            target="_blank" rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy text-white font-medium hover:bg-gold hover:text-gold-foreground transition">
            <MapPin size={16} /> Yol Tarifi Al
          </a>
        </div>
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-border aspect-square lg:aspect-auto lg:h-[520px]">
          <iframe
            title="BZN Airport Hotel konum haritası"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
            className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- REVIEWS ---------------- */
function Reviews() {
  const reviews = [
    { n: "Mehmet K.", t: "İş seyahati", r: "Havalimanına çok yakın, sabah uçuşum için mükemmel bir konaklama oldu. Personel çok ilgili." },
    { n: "Ayşe T.", t: "Aile tatili", r: "Odamız tertemiz ve genişti. Kahvaltı çeşit çeşit, çocuklarımız çok mutlu oldu." },
    { n: "John D.", t: "Transit", r: "Perfect location, friendly staff, great breakfast. Would absolutely stay again." },
    { n: "Selin A.", t: "Kısa konaklama", r: "Fiyat-performans çok iyi. Otopark ve transfer hizmeti büyük kolaylık." },
  ];
  return (
    <section className="py-24 lg:py-32 bg-navy-gradient text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-gold">Misafir Yorumları</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Misafirlerimizden <span className="text-gradient-gold">övgüler</span>
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20">
            <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}</div>
            <span className="font-bold text-lg">4.7/5</span>
            <span className="text-white/70 text-sm">· 1396+ yorum</span>
          </div>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((rv, i) => (
            <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur">
              <div className="flex text-gold mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
              </div>
              <p className="text-sm text-white/85 leading-relaxed">"{rv.r}"</p>
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="font-semibold">{rv.n}</div>
                <div className="text-xs text-white/60">{rv.t}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const faqs = [
    { q: "Giriş ve çıkış saatleri nedir?", a: "Giriş saatimiz 14:00, çıkış saatimiz 12:00'dir. Erken giriş ve geç çıkış talepleriniz için resepsiyonumuzla iletişime geçebilirsiniz." },
    { q: "Havalimanı transferi sağlıyor musunuz?", a: "Evet, İstanbul Havalimanı için talep üzerine transfer hizmeti sunuyoruz. Detaylar için lütfen önceden bilgi verin." },
    { q: "Kahvaltı dahil mi?", a: "Tüm konaklamalarımıza zengin açık büfe kahvaltı dahildir. Kahvaltı saatlerimiz 07:00 – 10:30 arasıdır." },
    { q: "Otopark ücretsiz mi?", a: "Evet, otelimizin geniş ve güvenli otoparkı tüm misafirlerimize ücretsizdir." },
    { q: "Wi-Fi hizmeti var mı?", a: "Tüm oda ve genel alanlarda yüksek hızlı ücretsiz Wi-Fi hizmetimiz mevcuttur." },
    { q: "Evcil hayvan kabul ediyor musunuz?", a: "Evcil hayvan politikamız hakkında bilgi almak için lütfen rezervasyondan önce bizimle iletişime geçin." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-5 lg:px-8">
        <div className="text-center">
          <SectionLabel>SSS</SectionLabel>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Sıkça Sorulan <span className="text-gradient-gold">Sorular</span>
          </h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="border border-border rounded-2xl overflow-hidden bg-card">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-medium text-navy">{f.q}</span>
                <ChevronDown className={`text-gold transition-transform ${open === i ? "rotate-180" : ""}`} size={20} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                    className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="iletisim" className="py-24 lg:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12">
        <div>
          <SectionLabel>İletişim & Rezervasyon</SectionLabel>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Konaklamanız için <span className="text-gradient-gold">bizimle iletişime geçin</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Rezervasyon, transfer veya özel istekleriniz için 7/24 ulaşabilirsiniz.
          </p>
          <div className="mt-8 space-y-4">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:border-gold transition group">
              <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold grid place-items-center"><Phone /></div>
              <div>
                <div className="text-xs text-muted-foreground">Telefon</div>
                <div className="font-semibold text-navy group-hover:text-gold transition">{PHONE}</div>
              </div>
            </a>
            <a href={WA} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:border-gold transition group">
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 text-[#25D366] grid place-items-center"><MessageCircle /></div>
              <div>
                <div className="text-xs text-muted-foreground">WhatsApp</div>
                <div className="font-semibold text-navy group-hover:text-gold transition">Mesaj gönder</div>
              </div>
            </a>
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold grid place-items-center shrink-0"><MapPin /></div>
              <div>
                <div className="text-xs text-muted-foreground">Adres</div>
                <div className="font-semibold text-navy leading-snug">{ADDRESS}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-card border border-border">
                <div className="text-xs text-muted-foreground">Giriş</div>
                <div className="font-display text-2xl font-bold text-navy">14:00</div>
              </div>
              <div className="p-5 rounded-2xl bg-card border border-border">
                <div className="text-xs text-muted-foreground">Çıkış</div>
                <div className="font-display text-2xl font-bold text-navy">12:00</div>
              </div>
            </div>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="p-7 lg:p-9 rounded-3xl bg-card border border-border shadow-sm h-fit">
          <h3 className="font-display text-2xl font-bold text-navy">Rezervasyon Talebi</h3>
          <p className="text-sm text-muted-foreground mt-1">Sizi en kısa sürede arayalım.</p>
          <div className="mt-6 space-y-4">
            <Field label="Ad Soyad" icon={<Users size={16} />}><input required className="input" placeholder="Adınız" /></Field>
            <Field label="Telefon" icon={<Phone size={16} />}><input required type="tel" className="input" placeholder="+90" /></Field>
            <Field label="E-posta" icon={<Mail size={16} />}><input type="email" className="input" placeholder="ornek@mail.com" /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Giriş" icon={<Calendar size={16} />}><input type="date" className="input" /></Field>
              <Field label="Çıkış" icon={<Calendar size={16} />}><input type="date" className="input" /></Field>
            </div>
            <Field label="Not"><textarea rows={3} className="input resize-none" placeholder="Özel istekleriniz..." /></Field>
          </div>
          <button type="submit" disabled={sent}
            className="mt-6 w-full inline-flex justify-center items-center gap-2 py-4 rounded-full bg-gold text-gold-foreground font-semibold hover:brightness-95 transition disabled:opacity-60">
            {sent ? <><Check size={18} /> Talebiniz alındı</> : <><Send size={16} /> Rezervasyon Talebi Gönder</>}
          </button>
          <style>{`.input{width:100%;padding:.75rem 1rem;border-radius:.75rem;border:1px solid var(--color-border);background:var(--color-background);font-size:.875rem;outline:none;transition:border-color .2s}.input:focus{border-color:var(--color-gold)}`}</style>
        </form>
      </div>
    </section>
  );
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="font-display text-2xl font-bold">BZN <span className="text-gold">Airport Hotel</span></div>
          <p className="mt-3 text-sm text-white/70 leading-relaxed">
            İstanbul Havalimanı yakınında premium konfor, sıcak misafirperverlik.
          </p>
          <div className="mt-5 flex items-center gap-1.5 text-gold">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
            <span className="text-white text-sm font-medium ml-2">4.7/5</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-gold">Hızlı Bağlantılar</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-gold transition">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-gold">Hizmetler</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Ücretsiz Kahvaltı</li><li>Ücretsiz Wi-Fi</li><li>Ücretsiz Otopark</li>
            <li>Havalimanı Transferi</li><li>7/24 Resepsiyon</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-gold">İletişim</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin size={16} className="text-gold shrink-0 mt-0.5" /> {ADDRESS}</li>
            <li><a href={`tel:${PHONE_TEL}`} className="flex gap-2 hover:text-gold"><Phone size={16} className="text-gold" /> {PHONE}</a></li>
            <li><a href={WA} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-gold"><MessageCircle size={16} className="text-gold" /> WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-12 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} BZN Airport Hotel. Tüm hakları saklıdır.</span>
        <span>Arnavutköy / İstanbul</span>
      </div>
    </footer>
  );
}

/* ---------------- FLOATING ---------------- */
function FloatingActions() {
  return (
    <>
      <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl hover:scale-110 transition">
        <MessageCircle size={26} />
      </a>
      <a href="#iletisim"
        className="fixed bottom-5 left-5 z-40 lg:hidden inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gold text-gold-foreground font-semibold shadow-xl">
        <Calendar size={16} /> Rezervasyon
      </a>
    </>
  );
}

/* ---------------- HELPERS ---------------- */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold font-semibold">
      <span className="w-8 h-px bg-gold" /> {children}
    </span>
  );
}
