import { CONFIG } from './config'
import { motion } from 'framer-motion'
import { MessageSquare, Phone, Mail, Truck, Shield, Gauge } from 'lucide-react'
import React from "react"

/* =======================
   Carrusel (componente)
   ======================= */
function Carousel({ images, interval = 3000 }) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const timerRef = React.useRef(null);

  React.useEffect(() => {
    if (paused || images.length <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(timerRef.current);
  }, [paused, images.length, interval]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-slate-200/60 shadow-sm bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="relative h-72 md:h-[32rem] bg-black">
        {images.map((src, i) => (
          <motion.div
            key={src}
            className={`absolute inset-0 ${i === index ? 'z-10' : 'z-0'} flex items-center justify-center`}
            initial={{ opacity: 0 }}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          >
            <motion.img
              src={src}
              alt={`slide-${i+1}`}
              className="max-h-full max-w-full object-contain"
              initial={{ scale: 1.0 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 0.6 }}
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.18))]" />
          </motion.div>
        ))}
      </div>

      {/* Flechas */}
      <button
        onClick={prev}
        aria-label="Anterior"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-3 py-1 rounded-xl shadow border text-slate-700"
      >
        ◀
      </button>
      <button
        onClick={next}
        aria-label="Siguiente"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-3 py-1 rounded-xl shadow border text-slate-700"
      >
        ▶
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir a slide ${i+1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition ${i === index ? 'bg-white border border-white shadow' : 'bg-white/50 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  );
}

/* =======================
   Datos de Servicios
   ======================= */
const SERVICES = [
  {
    title: "Ventas de equipos especializados",
    desc: "Venta de equipos para ensayos no destructivos, control y monitoreo, asegurando trazabilidad y confianza para la industria minera.",
    bullets: [
      "Cámaras termográficas industriales (inspección predictiva)",
      "Dinamómetros de distintas capacidades",
      "Soluciones de monitoreo y control confiables"
    ],
    image: "/images/ventas-equipos.jpg",
  },
  {
    title: "Arriendo de equipos para la minería",
    desc: "Arriendo de equipos para la fabricación de empalmes de correas con alma de acero, equipos vulcanizadores y rieles, con soporte técnico y mantención preventiva incluida.",
    bullets: [
      "Dinamómetros",
      "Medidores de espesores ultrasónicos",
      "Cord Stripper (desencordador)",
      "Máquina extrusora para empalmes",
      "Datalogger"
    ],
    image: "/images/arriendo-equipos.jpg",
  },
  {
    title: "Certificación de empalmes y mantención de equipos vulcanizadores",
    desc: "Certificación en la construcción de empalmes de correas transportadoras (carcasa textil o alma de acero), con personal técnico especializado y experiencia en grandes proyectos para BHP, Anglo American, CODELCO, Collahuasi y más. Utilizamos equipos certificados y calibrados bajo normas internacionales DIN 22101 y 22102. También ofrecemos mantenimiento de equipos vulcanizadores para asegurar continuidad y confiabilidad operacional.",
    bullets: [
      "Certificación de empalmes (carcasa textil y alma de acero)",
      "Mantenimiento de equipos vulcanizadores",
      "Informes técnicos trazables y validados"
    ],
    image: "/images/Mantencion.jpg",
  },
];

/* =======================
   Imágenes
   ======================= */
const CAROUSEL_IMAGES = Array.from({ length: 7 }, (_, i) => `/images/galeria-${i + 1}.jpg`);
const GALLERY_IMAGES  = Array.from({ length: 7 }, (_, i) => `/images/galeria-${i + 1}.jpg`);

/* =======================
   Masonry + Lightbox
   ======================= */
function GalleryMasonry({ images }) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  // Preload vecinos para transición suave
  React.useEffect(() => {
    if (!open || images.length < 2) return;
    const prev = new Image(); prev.src = images[(index - 1 + images.length) % images.length];
    const next = new Image(); next.src = images[(index + 1) % images.length];
  }, [open, index, images]);

  const openAt = (i) => { setIndex(i); setOpen(true); };
  const close = () => setOpen(false);
  const prev = () => setIndex(i => (i - 1 + images.length) % images.length);
  const next = () => setIndex(i => (i + 1) % images.length);

  return (
    <>
      {/* Masonry responsive */}
      <div className="columns-2 md:columns-3 gap-5 [column-fill:_balance]">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => openAt(i)}
            className="mb-4 w-full overflow-hidden rounded-xl border bg-white break-inside-avoid group"
            aria-label={`Abrir imagen ${i+1}`}
            title="Ver grande"
          >
            <img
              src={src}
              alt={`galeria-${i+1}`}
              loading="lazy"
              className="w-full h-auto object-cover transition group-hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
          onClick={close}
        >
          <div className="absolute inset-0 flex items-center justify-center p-4" onClick={e => e.stopPropagation()}>
            <img
              key={images[index]}
              src={images[index]}
              alt={`full-${index+1}`}
              className="max-h-[85vh] max-w-[92vw] object-contain rounded-xl shadow-2xl bg-black/20"
            />

            {/* Cerrar */}
            <button
              onClick={close}
              className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-slate-800 font-bold shadow"
              aria-label="Cerrar"
              title="Cerrar (Esc)"
            >
              ×
            </button>

            {/* Flechas */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white px-3 py-2 shadow text-slate-800"
                  aria-label="Anterior"
                >
                  ◀
                </button>
                <button
                  onClick={next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white px-3 py-2 shadow text-slate-800"
                  aria-label="Siguiente"
                >
                  ▶
                </button>
              </>
            )}

            {/* Indicador */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-white/90 text-sm">
              {index + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* =======================
   Página
   ======================= */
export default function Landing() {
  return (
    <div className="relative min-h-screen text-slate-800 bg-white bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.12),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(249,115,22,0.12),transparent_55%)]">
      
      {/* Marca de agua fija */}
      <img 
        src="/images/logo-watermark.png" 
        alt="Marca de agua logo" 
        className="pointer-events-none select-none fixed inset-0 m-auto opacity-5 w-[70%] h-auto z-0" 
      />

      {/* Contenido principal */}
      <div className="relative z-10">

        {/* Top Bar */}
        <div className="w-full bg-slate-900 text-white text-sm">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4" /> <a href={`tel:${CONFIG.phone.replace(/\s/g,'')}`}>{CONFIG.phone}</a>
              <span className="opacity-50">•</span>
              <Mail className="h-4 w-4" /> <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
            </div>
            <div />
          </div>
        </div>

        {/* Navbar con logo */}
        <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {CONFIG.logoUrl && (
                <img
                  src={CONFIG.logoUrl}
                  alt={CONFIG.brandName}
                  className="h-10 w-auto object-contain"
                />
              )}
              <h1 className="font-bold text-xl">{CONFIG.brandName}</h1>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <a href="#servicios" className="hover:text-blue-700">Servicios</a>
              <a href="#galeria" className="hover:text-blue-700">Galería</a>
              <a href="#contacto" className="hover:text-blue-700">Contacto</a>
            </div>
          </nav>
        </header>

        {/* Hero minero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img src="/images/hero-minero.jpg" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,22,39,0.75),rgba(9,22,39,0.55))]" />
            <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_60%)]" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-start md:items-center text-white">
            <motion.div
              initial={{opacity:0, y:16}}
              animate={{opacity:1, y:0}}
              transition={{duration:0.6}}
              className="-mt-12 md:-mt-16 ml-12 md:ml-16"
            >
              {CONFIG.logoUrl && (
                <img
                  src={CONFIG.logoUrl}
                  alt={CONFIG.brandName}
                  className="h-72 md:h-96 w-auto object-contain mb-4 ml-12 md:ml-20 drop-shadow-[0_4px_12px_rgba(255,255,255,0.55)]"
                />
              )}

              {/* Badges */}
              <div className="-mt-14 flex flex-wrap gap-3">
                <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/15 border border-white/20">Minería • Industria • Montajes</span>
                <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/15 border border-white/20">Atención 24/7 emergencia</span>
              </div>

              {/* CTAs */}
              <div className="mt-4 flex gap-3 ml-8 md:ml-16">
                <a className="inline-flex items-center justify-center rounded-2xl h-11 px-5 font-medium bg-blue-600 hover:bg-blue-700 text-white" href="#contacto">Solicitar cotización</a>
                <a className="inline-flex items-center justify-center rounded-2xl h-11 px-5 font-medium border border-white/30 hover:bg-white/10 text-white" href={`https://wa.me/${CONFIG.whatsapp.replace(/[^\d]/g,'')}`} target="_blank" rel="noreferrer">WhatsApp</a>
              </div>
            </motion.div>

            {/* Imagen destacada */}
            <motion.div
              initial={{opacity:0, scale:.98}}
              animate={{opacity:1, scale:1}}
              transition={{duration: 0.6, delay: 0.05}}
              className="hidden md:block -mt-32"
            >
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/20 backdrop-blur">
                <img src="/images/arriendo-equipos.jpg" alt="Equipos" className="w-full h-[420px] object-contain" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Servicios */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="group rounded-2xl overflow-hidden border shadow-sm bg-white"
            >
              {s.image && (
                <div className="relative aspect-video overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover transition group-hover:scale-[1.03]" />
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-600 to-orange-500" />
                </div>
              )}
              <div className="p-5">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <span className="p-2 rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">⚙️</span>
                  {s.title}
                </div>
                <p className="text-slate-600 text-sm mt-2">{s.desc}</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Separador diagonal */}
        <div className="relative h-10">
          <div className="absolute inset-0 -skew-y-2 bg-[linear-gradient(90deg,rgba(30,64,175,.06),rgba(249,115,22,.06))]" />
        </div>

        {/* Galería (masonry + lightbox) */}
        <section id="galeria" className="max-w-7xl mx-auto px-4 py-12">
          <h3 className="text-2xl md:text-3xl font-bold">Galería</h3>
          <p className="text-slate-600 mt-2">Nuestros trabajos y equipos en terreno.</p>
          <div className="mt-6">
            <GalleryMasonry images={GALLERY_IMAGES} />
          </div>
        </section>

        {/* CTA final */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="rounded-2xl bg-blue-700 text-white px-6 py-10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold">¿Listo para cotizar?</h3>
              <p className="opacity-90 mt-2">Cuéntanos qué equipo o servicio necesitas y la fecha. Respondemos el mismo día hábil.</p>
              <div className="mt-6 flex flex-wrap gap-3 ml-8 md:ml-16">
                <CTAButton href="#contacto" light>Solicitar cotización</CTAButton>
                <CTAButton href={`https://wa.me/${CONFIG.whatsapp.replace(/[^\d]/g,'')}`} lightOutline target="_blank">WhatsApp</CTAButton>
              </div>
            </div>
            <ul className="text-sm opacity-95 space-y-2">
              <li className="flex items-center gap-2"><Gauge className="h-4 w-4" /> Entrega rápida</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4" /> Garantía y soporte</li>
              <li className="flex items-center gap-2"><Truck className="h-4 w-4" /> Atención técnica especializada</li>
            </ul>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="max-w-7xl mx-auto px-4 py-16">
          <h3 className="text-2xl md:text-3xl font-bold">Contacto</h3>
          <p className="text-slate-600 mt-2">Cuéntanos qué equipo o servicio necesitas y la fecha. Respondemos el mismo día hábil.</p>
          <ContactForm />
        </section>

        {/* Footer */}
        <footer className="border-t bg-white/70">
          <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="flex flex-col items-start gap-3 mb-3">
                {CONFIG.logoUrl && (
                  <img
                    src={CONFIG.logoUrl}
                    alt={CONFIG.brandName}
                    className="h-20 md:h-28 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
                  />
                )}
                <span className="font-semibold">{CONFIG.brandName}</span>
              </div>
              <p className="text-slate-600">Ventas, arriendos y mantenciones — {CONFIG.address}.</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Navegación</p>
              <ul className="space-y-1 text-slate-600">
                <li><a href="#servicios" className="hover:underline">Servicios</a></li>
                <li><a href="#galeria" className="hover:underline">Galería</a></li>
                <li><a href="#contacto" className="hover:underline">Contacto</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">Contacto</p>
              <ul className="space-y-1 text-slate-600">
                <li>Tel: {CONFIG.phone}</li>
                <li>Email: {CONFIG.email}</li>
                <li>© {new Date().getFullYear()} {CONFIG.brandName}</li>
              </ul>
            </div>
          </div>
        </footer>

        {/* WhatsApp flotante */}
        <a
          href={`https://wa.me/${CONFIG.whatsapp.replace(/[^\d]/g,'')}`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-6 right-6 shadow-lg rounded-full p-3 bg-emerald-500 text-white hover:bg-emerald-600"
          aria-label="Chatear por WhatsApp"
          title="Chatear por WhatsApp"
        >
          <MessageSquare className="h-6 w-6" />
        </a>
      </div>
    </div>
  )
}

/** UI helpers **/
function Badge({ children }) {
  return <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700">{children}</span>
}
function CTAButton({ href, children, target, outline, light, lightOutline }) {
  const base = "inline-flex items-center justify-center rounded-2xl font-medium transition h-11 px-5 no-underline"
  const solid = "bg-blue-600 hover:bg-blue-700 text-white"
  const outlined = "border border-blue-200 hover:bg-blue-50 text-blue-700"
  const solidLight = "bg-white hover:bg-white/90 text-blue-700"
  const outlinedLight = "border border-white/70 hover:bg-white/10 text-white"
  const style =
    light ? solidLight :
    lightOutline ? outlinedLight :
    outline ? outlined : solid
  return <a className={`${base} ${style}`} href={href} {...(target ? {target, rel:"noreferrer"} : {})}>{children}</a>
}
function ContactForm() {
  const [form, setForm] = React.useState({
    name: "", email: "", phone: "", service: "", message: ""
  });
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState({ ok: null, msg: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setResult({ ok: null, msg: "" });

    if (!form.name || !form.email || !form.message) {
      setResult({ ok: false, msg: "Por favor completa nombre, email y mensaje." });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setResult({ ok: true, msg: "¡Gracias! Te contactaremos pronto." });
        setForm({ name: "", email: "", phone: "", service: "", message: "" });
      } else {
        setResult({ ok: false, msg: data?.error || "No pudimos enviar el mensaje." });
      }
    } catch {
      setResult({ ok: false, msg: "Error de red. Intenta nuevamente." });
    } finally {
      setLoading(false);
    }
  };

  const waNumber = (CONFIG.whatsapp || "").replace(/[^\d]/g, "");
  const waText = encodeURIComponent(
    `Hola, soy ${form.name || "(tu nombre)"}.\n` +
    `Email: ${form.email || ""}\n` +
    `Tel: ${form.phone || ""}\n` +
    `Interés: ${form.service || ""}\n\n` +
    `${form.message || ""}`
  );

  return (
    <div className="mt-8 grid md:grid-cols-3 gap-6">
      {/* Datos rápidos */}
      <div className="rounded-2xl bg-white border shadow-sm p-6">
        <p className="font-semibold text-slate-800">Datos de contacto</p>
        <ul className="mt-3 text-sm text-slate-700 space-y-2">
          <li>📞 {CONFIG.phone}</li>
          <li>✉️ {CONFIG.email}</li>
          <li>📍 {CONFIG.address}</li>
        </ul>

        <a
          href={`https://wa.me/${waNumber}?text=${waText}`}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-2xl h-11 px-5 font-medium bg-emerald-500 text-white hover:bg-emerald-600"
        >
          Escribir por WhatsApp
        </a>

        {result.msg && (
          <div className={`mt-4 text-sm p-3 rounded-xl border ${result.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
            {result.msg}
          </div>
        )}
      </div>

      {/* Formulario */}
      <form onSubmit={onSubmit} className="md:col-span-2 rounded-2xl bg-white border shadow-sm p-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Nombre *</label>
            <input
              name="name" value={form.name} onChange={onChange}
              className="mt-1 w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
              placeholder="Tu nombre"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email *</label>
            <input
              type="email" name="email" value={form.email} onChange={onChange}
              className="mt-1 w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
              placeholder="tu@correo.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Teléfono</label>
            <input
              name="phone" value={form.phone} onChange={onChange}
              className="mt-1 w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
              placeholder="+56 9 1234 5678"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Interés</label>
            <select
              name="service" value={form.service} onChange={onChange}
              className="mt-1 w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Selecciona…</option>
              <option>Ventas de equipos</option>
              <option>Arriendo de equipos</option>
              <option>Certificación/Mantención</option>
              <option>Otros</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-700">Mensaje *</label>
          <textarea
            name="message" value={form.message} onChange={onChange} rows={5}
            className="mt-1 w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
            placeholder="Describe tu requerimiento (equipo/servicio y fechas)…"
            required
          />
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-2xl h-11 px-5 font-medium bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60"
          >
            {loading ? "Enviando…" : "Enviar"}
          </button>

          <a
            href={`mailto:${CONFIG.email}?subject=${encodeURIComponent("Consulta desde sitio web")}&body=${encodeURIComponent(
              `Nombre: ${form.name}\nEmail: ${form.email}\nTeléfono: ${form.phone}\nInterés: ${form.service}\n\n${form.message}`
            )}`}
            className="inline-flex items-center justify-center rounded-2xl h-11 px-5 font-medium border border-blue-200 hover:bg-blue-50 text-blue-700"
          >
            Enviar por Email
          </a>
        </div>
      </form>
    </div>
  );
}