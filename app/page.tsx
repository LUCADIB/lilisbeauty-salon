import MobileMenu from "./components/MobileMenu";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* NAVBAR */}
      <div className="absolute top-0 left-0 w-full z-20 px-6 md:px-16 py-6 flex justify-between items-center">

        {/* Logo */}
        <img
          src="/logo.png"
          alt="logo"
          className="h-8 md:h-10 object-contain"
        />

        {/* Menu */}
        <div className="hidden md:flex gap-8 text-sm text-white tracking-wide">
          <a href="#" className="hover:text-[#c9a46c] transition">Home</a>
          <a href="#" className="hover:text-[#c9a46c] transition">Services</a>
          <a href="#" className="hover:text-[#c9a46c] transition">About</a>
          <a href="#" className="hover:text-[#c9a46c] transition">Contact</a>
        </div>

        {/* Desktop CTA */}
        <a
          href="#"
          className="hidden md:block border border-[#c9a46c] text-[#c9a46c] px-4 py-2 rounded-md text-sm hover:bg-[#c9a46c] hover:text-black transition"
        >
          Book Now
        </a>

        {/* Mobile Menu */}
        <MobileMenu />
      </div>

      {/* HERO */}
      {/* ===== HERO ===== */}
      <>
        {/* ===== MOBILE HERO (NUEVO) ===== */}
        <section className="relative min-h-screen overflow-hidden bg-black md:hidden">

          {/* Imagen arriba */}
          <div className="relative h-[55vh] w-full">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <h2 className="
      text-[500px]
      font-serif
      leading-none
      tracking-tight
      select-none
      bg-gradient-to-b from-white/50 via-white/10 to-transparent
      bg-clip-text
      text-transparent
      blur-[1px]
      opacity-60
    ">
                BROWS
              </h2>
            </div>
            <img
              src="/model.png"
              alt="model"
              className="h-full w-full object-contain mt-8 object-[center_20%] scale-95"
            />
          </div>

          {/* Panel contenido */}
          <div className="
      relative z-10
      -mt-12
      rounded-t-[32px]
      bg-black/95
      px-6 pt-10 pb-12
      text-center
      border-t border-white/10
    ">
            <p className="text-xs tracking-[0.25em] text-[#c9a46c] mb-4">
              MIAMI, FL
            </p>

            <h1 className="text-4xl font-serif leading-tight">
              BROWS THAT <br /> EMPOWER
            </h1>

            <p className="italic text-[#c9a46c] mt-2 text-lg">
              confidence that lasts
            </p>

            <p className="text-gray-300 mt-5 text-sm leading-relaxed">
              Expert microblading and beauty services designed to enhance your natural beauty.
            </p>

            <div className="mt-8 flex flex-col gap-4">

              <a
                href="#"
                className="w-full bg-[#c9a46c] text-black px-6 py-3 rounded-md font-medium"
              >
                Book Now
              </a>

              <a
                href="#"
                className="w-full border border-white/70 px-6 py-3 rounded-md"
              >
                Services
              </a>

            </div>
          </div>
        </section>

        {/* ===== DESKTOP HERO (TUYO SIN TOCAR) ===== */}
        <section className="relative hidden md:flex items-center min-h-screen px-6 md:px-16 overflow-hidden">

          {/* Background gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000_70%)] z-0" />

          {/* Desktop Image */}
          <div className="hidden md:block absolute right-10 bottom-[-10px] h-[92%] w-[50%]">
            <img
              src="/model.png"
              alt="model"
              className="object-contain h-full w-full object-bottom"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,164,108,0.2),_transparent_70%)]" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-xl text-left">

            <p className="text-sm tracking-widest text-[#c9a46c] mb-4">
              MIAMI, FL
            </p>

            <h1 className="text-4xl md:text-7xl font-serif leading-tight">
              BROWS THAT <br /> EMPOWER
            </h1>

            <p className="italic text-[#c9a46c] mt-2 text-lg">
              confidence that lasts
            </p>

            <p className="text-gray-300 mt-6">
              Expert microblading and beauty services designed to enhance your natural beauty.
            </p>

            <div className="mt-8 flex gap-4">

              <a
                href="#"
                className="bg-[#c9a46c] text-black px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
              >
                Book Now
              </a>

              <a
                href="#"
                className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition"
              >
                Services
              </a>

            </div>
          </div>

        </section>
      </>
    </main>
  );
}