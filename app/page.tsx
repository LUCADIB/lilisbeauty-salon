"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MobileMenu from "./components/MobileMenu";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const bgText = {
  hidden: { opacity: 0, filter: "blur(4px)" },
  visible: {
    opacity: 0.6,
    filter: "blur(1px)",
    transition: { duration: 1.2, ease: "easeOut" as const },
  },
};

const imgReveal = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: "easeOut" as const },
  },
};

const btnHover = { scale: 1.05, filter: "brightness(1.15)" };

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const services = [
  { src: "/highlights.png", label: "Highlights" },
  { src: "/alisado.png", label: "Alisado" },
  { src: "/color.png", label: "Color & Balayage" },
  { src: "/unas.png", label: "Uñas" },
];

const testimonials = [
  {
    text: "El mejor balayage que me han hecho en Miami. El resultado fue perfecto.",
    name: "María G.",
  },
  {
    text: "Mis uñas nunca habían quedado tan elegantes. Súper profesional.",
    name: "Andrea R.",
  },
  {
    text: "Me encantó la atención y el resultado. Volveré sin duda.",
    name: "Laura P.",
  },
  {
    text: "Cambio total. Entendió exactamente lo que quería.",
    name: "Sofía M.",
  },
];

export default function Home() {
  const [selected, setSelected] = useState<{ src: string; label: string } | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!selected) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected]);

  return (
    <main className="bg-black text-white min-h-screen">
      {/* NAVBAR */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
        className="absolute top-0 left-0 w-full z-20 px-6 md:px-16 py-6 flex justify-between items-center"
      >
        <img
          src="/logo.png"
          alt="logo"
          className="h-10 md:h-14 object-contain"
        />

        <div className="hidden md:flex gap-8 text-sm text-white tracking-wide">
          <a href="#" className="hover:text-[#c9a46c] transition">Inicio</a>
          <a href="#servicios" className="hover:text-[#c9a46c] transition">Servicios</a>
          <a href="#contacto" className="hover:text-[#c9a46c] transition">Contacto</a>
        </div>

        <a
          href="https://lilisbeautysalon.setmore.com/#about"
          target="_blank"
          className="hidden md:block border border-[#c9a46c] text-[#c9a46c] px-4 py-2 rounded-md text-sm hover:bg-[#c9a46c] hover:text-black transition"
        >
          Reservar
        </a>

        <MobileMenu />
      </motion.div>

      {/* ===== MOBILE HERO ===== */}
      <section className="relative min-h-screen overflow-hidden bg-black md:hidden">
        <div className="relative h-[55vh] w-full">
          <motion.div
            variants={bgText}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
          >
            <h2 className="text-[500px] font-serif leading-none tracking-tight select-none bg-gradient-to-b from-white/50 via-white/10 to-transparent bg-clip-text text-transparent opacity-60">
              BROWS
            </h2>
          </motion.div>
          <motion.img
            variants={imgReveal}
            initial="hidden"
            animate="visible"
            src="/model.png"
            alt="model"
            className="h-full w-full object-contain mt-8 object-[center_20%] scale-95"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 -mt-12 rounded-t-[32px] bg-black/95 px-6 pt-10 pb-12 text-center border-t border-white/10"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.25em] text-[#c9a46c] mb-4">
            MIAMI, FL
          </motion.p>

          <motion.h1 variants={fadeUp} className="text-4xl font-serif leading-tight">
            BELLEZA QUE <br /> TRANSFORMA
          </motion.h1>

          <motion.p variants={fadeUp} className="italic text-[#c9a46c] mt-2 text-lg">
            Lili’s Beauty Salon
          </motion.p>

          <motion.p variants={fadeUp} className="text-gray-300 mt-5 text-sm leading-relaxed">
            Especialista en color, balayage y uñas, creando resultados únicos que realzan tu estilo y personalidad.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-4">
            <motion.a
              href="https://lilisbeautysalon.setmore.com/#about"
              target="_blank"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="w-full bg-[#c9a46c] text-black px-6 py-3 rounded-md font-medium"
            >
              Reservar ahora
            </motion.a>

            <motion.a
              href="#servicios"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="w-full border border-white/70 px-6 py-3 rounded-md"
            >
              Ver servicios
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== DESKTOP HERO ===== */}
      <section className="relative hidden md:flex items-center min-h-screen px-6 md:px-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000_70%)] z-0" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" as const }}
          className="hidden md:block absolute right-10 bottom-[-10px] h-[92%] w-[50%]"
        >
          <img
            src="/model.png"
            alt="model"
            className="object-contain h-full w-full object-bottom"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,164,108,0.2),_transparent_70%)]" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-xl text-left"
        >
          <motion.p variants={fadeUp} className="text-sm tracking-widest text-[#c9a46c] mb-4">
            MIAMI, FL
          </motion.p>

          <motion.h1 variants={fadeUp} className="text-4xl md:text-7xl font-serif leading-tight">
            BELLEZA QUE <br /> TRANSFORMA
          </motion.h1>

          <motion.p variants={fadeUp} className="italic text-[#c9a46c] mt-2 text-lg">
            Lili’s Beauty Salon
          </motion.p>

          <motion.p variants={fadeUp} className="text-gray-300 mt-6">
            Especialista en color, balayage y uñas, creando resultados únicos que realzan tu estilo y personalidad.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex gap-4">
            <motion.a
              href="https://lilisbeautysalon.setmore.com/#about"
              target="_blank"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="bg-[#c9a46c] text-black px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
            >
              Reservar ahora
            </motion.a>

            <motion.a
              href="#servicios"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition"
            >
              Ver servicios
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* ANCLA SERVICIOS */}
      <div id="servicios" />

      {/*===== SERVICIOS - MOBILE STACKING ===== */}
      <section className="md:hidden bg-black">
        <div className="px-4 pt-12 pb-4 text-center">
          <h2 className="text-3xl font-serif">
            Servicios
          </h2>
          <p className="italic text-[#c9a46c] mt-2">
            Servicios de alto nivel en color, balayage y uñas, diseñados para resaltar tu estilo con precisión y elegancia.
          </p>
        </div>

        <div className="relative">
          {services.map((s, i) => (
            <div
              key={s.label}
              className="sticky top-0 h-screen flex items-center justify-center px-2"
              style={{ zIndex: 10 + i }}
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" as const }}
                onClick={() => setSelected(s)}
                className="relative w-full h-[82vh] overflow-hidden rounded-3xl cursor-pointer border border-[#c9a46c]/90"
              >
                <img
                  src={s.src}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="px-4 py-1.5 rounded-full text-sm font-medium text-white bg-black/60 backdrop-blur-md border border-white/10">
                    {s.label}
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/*===== SERVICIOS - DESKTOP GRID ===== */}
      <section className="hidden md:block bg-black px-2 md:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-5xl font-serif">
            Servicios
          </h2>
          <p className="italic text-[#c9a46c] mt-2">
            Servicios de alto nivel en color, balayage y uñas, diseñados para resaltar tu estilo con precisión y elegancia.
          </p>
        </div>

        <motion.div
          variants={cardContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="columns-2 md:columns-4 gap-2 space-y-3"
        >
          {services.map((s) => (
            <motion.div
              key={s.label}
              variants={cardReveal}
              onClick={() => setSelected(s)}
              className="relative group overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={s.src}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4">
                <span className="px-4 py-1.5 rounded-full text-sm font-medium text-white bg-black/60 backdrop-blur-md border border-white/10">
                  {s.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* RESULTADOS */}

      <section className="bg-black px-2 md:px-8 py-10">

  {/* HEADER */}
  <div className="mb-12 text-center md:text-left">
    <h2 className="text-3xl md:text-5xl font-serif">
      Resultados
    </h2>
    <p className="italic text-[#c9a46c] mt-3 text-sm md:text-base">
      Transformaciones reales donde cada detalle cuenta. Resultados que elevan la confianza y marcan la diferencia.
    </p>
  </div>

  {/* GRID */}
  <motion.div
    variants={cardContainer}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="grid grid-cols-2 md:grid-cols-4 gap-[6px]"
  >

    {[
      "/videos/1.mp4",
      "/videos/2.mp4",
      "/videos/3.mp4",
      "/videos/4.mp4",
      "/videos/5.mp4",
      "/videos/6.mp4",
    ].map((src, i) => (
      <motion.div
        key={i}
        variants={cardReveal}
        onClick={() => setSelectedVideo(src)}
        className="mb-[4px] relative group cursor-pointer overflow-hidden rounded-xl"
      >

        {/* VIDEO */}
        <div className="relative md:aspect-[4/5] overflow-hidden rounded-xl">
  <video
    src={src}
    autoPlay
    muted
    loop
    playsInline
    className="
      w-full h-full object-cover
      transition duration-700 ease-out
      group-hover:scale-105
    "
  />
</div>
        {/* HOVER OVERLAY SUTIL */}
        <div className="
          absolute inset-0
          bg-black/0 group-hover:bg-black/20
          transition duration-500
        " />

        {/* ICONO PLAY */}
        <div className="
          absolute inset-0 flex items-center justify-center
          opacity-0 group-hover:opacity-100
          transition duration-500
        ">
          <div className="
            w-12 h-12 rounded-full
            bg-white/10 backdrop-blur-md
            flex items-center justify-center
            border border-white/20
          ">
            <span className="text-white text-lg">▶</span>
          </div>
        </div>

      </motion.div>
    ))}

  </motion.div>

</section>

{/* ===== TESTIMONIOS ===== */}
<section className="bg-black px-2 md:px-8 py-20">

  {/* HEADER */}
  <div className="mb-12 text-center md:text-left">
    <h2 className="text-3xl md:text-5xl font-serif">
      Testimonios
    </h2>
    <p className="italic text-[#c9a46c] mt-3 text-sm md:text-base">
      La confianza de nuestras clientas es nuestro mayor respaldo. Historias reales, resultados que hablan.
    </p>
  </div>

  {/* SLIDER */}
  <div
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    className="overflow-hidden"
  >
    <motion.div
      drag="x"
      dragConstraints={{ left: -2000, right: 0 }}
      dragElastic={0.05}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      animate={
        isHovered || isDragging
          ? { x: 0 }
          : {
              x: [0, -1920],
            }
      }
      transition={
        isHovered || isDragging
          ? { duration: 0 }
          : {
              x: {
                duration: 45,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              },
            }
      }
      className="flex gap-4"
    >
      {[
        ...testimonials,
        ...testimonials,
        ...testimonials,
      ].map((t, i) => (
        <div
          key={i}
          className="
            min-w-[320px] md:min-w-[420px] max-w-[420px]
            bg-[#0a0a0a]
            border border-white/10
            rounded-2xl
            p-6
            flex flex-col justify-between
            flex-shrink-0
          "
        >
          {/* TEXTO */}
          <p className="text-white text-lg md:text-xl leading-relaxed">
            “{t.text}”
          </p>

          {/* FOOTER */}
          <div className="mt-6 flex items-center justify-between">
            <span className="text-[#c9a46c] text-sm">
              {t.name}
            </span>

            {/* ESTRELLAS */}
            <div className="flex gap-1 text-[#c9a46c] text-sm">
              ★ ★ ★ ★ ★
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  </div>

</section>


{/* ===== CTA FINAL + UBICACIÓN ===== */}
<section id="contacto" className="bg-black px-4 md:px-16 py-24 border-t border-white/10">

  <div className="grid md:grid-cols-2 gap-16 items-center">

    {/* ===== LADO IZQUIERDO (CTA) ===== */}
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >

      <motion.h2
        variants={fadeUp}
        className="text-3xl md:text-5xl font-serif leading-tight"
      >
        Agenda tu cita <br /> hoy mismo
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="text-gray-300 mt-6 max-w-md"
      >
        Vive una experiencia personalizada en color, balayage y uñas, diseñada para resaltar tu estilo y confianza.
      </motion.p>

      {/* BOTONES */}
      <motion.div
        variants={fadeUp}
        className="mt-8 flex flex-col sm:flex-row gap-4"
      >

        {/* RESERVAR */}
        <motion.a
          href="https://lilisbeautysalon.setmore.com/#about"
          target="_blank"
          whileHover={btnHover}
          transition={{ duration: 0.2 }}
          className="bg-[#c9a46c] text-black px-8 py-4 rounded-md font-medium text-center"
        >
          Reservar ahora
        </motion.a>

        {/* WHATSAPP */}
        <motion.a
          href="https://wa.me/17868007144"
          target="_blank"
          whileHover={btnHover}
          transition={{ duration: 0.2 }}
          className="border border-white px-8 py-4 rounded-md text-center"
        >
          WhatsApp
        </motion.a>

      </motion.div>

      {/* REDES */}
      <motion.div
        variants={fadeUp}
        className="mt-10 flex gap-6 text-sm text-gray-400"
      >
        <a
          href="https://www.instagram.com/lilinails_hair"
          target="_blank"
          className="hover:text-[#c9a46c] transition"
        >
          Instagram
        </a>

        <a
          href="https://www.facebook.com/profile.php?id=100083239279182"
          target="_blank"
          className="hover:text-[#c9a46c] transition"
        >
          Facebook
        </a>
      </motion.div>

    </motion.div>

    {/* ===== LADO DERECHO (INFO + MAPA) ===== */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden"
    >

      {/* MAPA */}
      <iframe
        src="https://www.google.com/maps?q=3201+North+Miami+Ave,+suite+27,+Miami,+FL,+33127&output=embed"
        className="w-full h-[250px] md:h-[300px] border-0"
        loading="lazy"
      />

      {/* INFO */}
      <div className="p-6 space-y-4">

        <div>
          <p className="text-[#c9a46c] text-sm">Ubicación</p>
          <p className="text-white text-sm">
            3201 North Miami Ave, suite 27<br />
            Miami, FL 33127
          </p>
        </div>

        <div>
          <p className="text-[#c9a46c] text-sm">Teléfono</p>
          <a
            href="tel:+17868007144"
            className="text-white text-sm hover:text-[#c9a46c]"
          >
            +1 786-800-7144
          </a>
        </div>

      </div>

    </motion.div>

  </div>

</section>

{/* ===== FOOTER ===== */}
<footer className="bg-black px-4 md:px-16 py-8 border-t border-white/10">

  <div className="flex flex-col md:flex-row justify-between gap-10">

    {/* LOGO + DESCRIPCIÓN */}
    <div className="max-w-sm">
      <img
        src="/logo.png"
        alt="logo"
        className="h-10 md:h-14 mb-4"
      />

      <p className="text-gray-400 text-sm leading-relaxed">
        Especialista en color, balayage y uñas, ofreciendo resultados elegantes y personalizados en Miami.
      </p>
    </div>

    {/* LINKS */}
    <div className="flex flex-col gap-3 text-sm text-gray-400">
      <span className="text-white mb-2">Navegación</span>

      <a href="#" className="hover:text-[#c9a46c] transition">Inicio</a>
      <a href="#" className="hover:text-[#c9a46c] transition">Servicios</a>
      <a href="#" className="hover:text-[#c9a46c] transition">Contacto</a>
    </div>

    {/* CONTACTO */}
    <div className="flex flex-col gap-3 text-sm text-gray-400">
      <span className="text-white mb-2">Contacto</span>

      <a
        href="tel:+17868007144"
        className="hover:text-[#c9a46c] transition"
      >
        +1 786-800-7144
      </a>

      <a
        href="https://wa.me/17868007144"
        target="_blank"
        className="hover:text-[#c9a46c] transition"
      >
        WhatsApp
      </a>

      <a
        href="https://www.instagram.com/lilinails_hair"
        target="_blank"
        className="hover:text-[#c9a46c] transition"
      >
        Instagram
      </a>

      <a
        href="https://www.facebook.com/profile.php?id=100083239279182"
        target="_blank"
        className="hover:text-[#c9a46c] transition"
      >
        Facebook
      </a>

    </div>

  </div>

  {/* LINEA FINAL */}
  <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
    © {new Date().getFullYear()} Lilis Beauty Salon. Todos los derechos reservados.
  </div>

</footer>

    {/* LIGHTBOX IMAGEN */}
{selected && (
  <div
    onClick={() => setSelected(null)}
    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
  >
    <div className="relative flex flex-col items-center gap-4">
      <img
        src={selected.src}
        className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
      />
      <span className="text-white text-sm tracking-wide bg-black/60 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/10">
        {selected.label}
      </span>
    </div>
  </div>
)}

{/* LIGHTBOX VIDEO */}
{selectedVideo && (
  <div
    className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
    onClick={() => setSelectedVideo(null)}
  >
    <video
      src={selectedVideo}
      controls
      autoPlay
      className="max-w-[90%] max-h-[90%] rounded-xl"
    />
  </div>
)}
    </main>
  );
}
