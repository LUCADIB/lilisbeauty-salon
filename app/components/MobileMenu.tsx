"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  // Bloquear scroll cuando el menú está abierto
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
      {/* Hamburguer button */}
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

      {/* Overlay + menu */}
      <div
        className={`fixed inset-0 z-20 flex flex-col items-center justify-center bg-black/95 backdrop-blur-sm transition-all duration-500 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="text-2xl text-white tracking-wide hover:text-[#c9a46c] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#"
          onClick={handleLinkClick}
          className="mt-12 border border-[#c9a46c] text-[#c9a46c] px-8 py-3 rounded-md text-lg hover:bg-[#c9a46c] hover:text-black transition-all duration-300"
        >
          Book Now
        </a>
      </div>
    </>
  );
}
