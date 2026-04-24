"use client";

import { useState, useEffect } from "react";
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

export default function Home() {
  const [selected, setSelected] = useState<{ src: string; label: string } | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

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
          className="h-8 md:h-10 object-contain"
        />

        <div className="hidden md:flex gap-8 text-sm text-white tracking-wide">
          <a href="#" className="hover:text-[#c9a46c] transition">Home</a>
          <a href="#" className="hover:text-[#c9a46c] transition">Services</a>
          <a href="#" className="hover:text-[#c9a46c] transition">About</a>
          <a href="#" className="hover:text-[#c9a46c] transition">Contact</a>
        </div>

        <a
          href="#"
          className="hidden md:block border border-[#c9a46c] text-[#c9a46c] px-4 py-2 rounded-md text-sm hover:bg-[#c9a46c] hover:text-black transition"
        >
          Book Now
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
            BROWS THAT <br /> EMPOWER
          </motion.h1>

          <motion.p variants={fadeUp} className="italic text-[#c9a46c] mt-2 text-lg">
            confidence that lasts
          </motion.p>

          <motion.p variants={fadeUp} className="text-gray-300 mt-5 text-sm leading-relaxed">
            Expert microblading and beauty services designed to enhance your natural beauty.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-4">
            <motion.a
              href="#"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="w-full bg-[#c9a46c] text-black px-6 py-3 rounded-md font-medium"
            >
              Book Now
            </motion.a>

            <motion.a
              href="#"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="w-full border border-white/70 px-6 py-3 rounded-md"
            >
              Services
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
            BROWS THAT <br /> EMPOWER
          </motion.h1>

          <motion.p variants={fadeUp} className="italic text-[#c9a46c] mt-2 text-lg">
            confidence that lasts
          </motion.p>

          <motion.p variants={fadeUp} className="text-gray-300 mt-6">
            Expert microblading and beauty services designed to enhance your natural beauty.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex gap-4">
            <motion.a
              href="#"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="bg-[#c9a46c] text-black px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
            >
              Book Now
            </motion.a>

            <motion.a
              href="#"
              whileHover={btnHover}
              transition={{ duration: 0.2 }}
              className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition"
            >
              Services
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/*===== SERVICIOS - MOBILE STACKING ===== */}
      <section className="md:hidden bg-black">
        <div className="px-4 pt-12 pb-4">
          <h2 className="text-3xl font-serif">
            SERVICIOS
          </h2>
          <p className="text-[#c9a46c] mt-2">
            Experiencia premium para realzar tu belleza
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
            SERVICIOS
          </h2>
          <p className="text-[#c9a46c] mt-2">
            Experiencia premium para realzar tu belleza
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
    <p className="text-[#c9a46c] mt-3 text-sm md:text-base">
      Transformaciones reales en video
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
