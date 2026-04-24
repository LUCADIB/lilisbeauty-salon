"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Inicio", href: "#" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre mí", href: "#" },
  { label: "Contacto", href: "#contacto" },
];

const overlayVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3, ease: "easeIn" as const },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.05, duration: 0.3, ease: "easeOut" as const },
  }),
};

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLinkClick = () => setOpen(false);

  return (
    <>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="md:hidden relative z-30 w-8 h-8 flex flex-col justify-center items-center gap-[5px] group"
        aria-label="Toggle menu"
      >
        <span
          className={`block h-[2px] w-6 bg-white rounded transition-all duration-300 ${
            open ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-6 bg-white rounded transition-all duration-300 ${
            open ? "opacity-0 scale-0" : ""
          }`}
        />
        <span
          className={`block h-[2px] w-6 bg-white rounded transition-all duration-300 ${
            open ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-black/95 backdrop-blur-sm"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={handleLinkClick}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-2xl text-white tracking-wide hover:text-[#c9a46c] transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.a
              href="https://lilisbeautysalon.setmore.com/#about"
              target="_blank"
              onClick={handleLinkClick}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.3, ease: "easeOut" }}
              className="mt-12 border border-[#c9a46c] text-[#c9a46c] px-8 py-3 rounded-md text-lg hover:bg-[#c9a46c] hover:text-black transition-all duration-300"
            >
              Reservar
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
