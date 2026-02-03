"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen text-white bg-linear-to-br from-fuchsia-600 via-pink-500 to-indigo-600">

      {/* ===== Navbar ===== */}
      <nav className="flex justify-between items-center px-8 py-5 sticky top-0 z-50 
        backdrop-blur-xl bg-white/10 border-b border-white/20">
        <h1 className="text-2xl font-extrabold tracking-wide">
          ✨ Alishba Fatima
        </h1>
        <ul className="flex gap-6 font-medium">
          {["Home", "About", "Services", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-yellow-300 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ===== Home ===== */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-center gap-14 px-8 py-28"
      >
        <div className="bg-white/15 backdrop-blur-xl p-8 rounded-3xl shadow-xl max-w-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Hi, I’m{" "}
            <span className="text-yellow-300">Alishba Fatima</span>
          </h2>
          <p className="text-lg leading-relaxed">
            I design and build <b>colorful, modern & responsive</b> websites
            using <b>Next.js, TypeScript</b> and <b>Tailwind CSS</b>.
          </p>
        </div>

        <Image
          src="/af.jpg"
          alt="Profile"
          width={260}
          height={260}
          className="rounded-full border-4 border-yellow-300 shadow-2xl"
        />
      </section>

      {/* ===== About ===== */}
      <section id="about" className="px-8 py-24 bg-black/20">
        <div className="max-w-5xl mx-auto bg-white/15 backdrop-blur-xl p-10 rounded-3xl shadow-xl">
          <h2 className="text-4xl font-bold mb-6 text-yellow-300">
            🌸 About Me
          </h2>
          <p className="text-lg leading-relaxed">
            I am a passionate frontend developer who loves creating beautiful,
            fast and user-friendly interfaces. My focus is on clean code,
            smooth UI and eye-catching designs.
          </p>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section id="services" className="px-8 py-24">
        <h2 className="text-4xl font-bold text-center mb-14 text-yellow-300">
          💎 Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Frontend Development",
            "UI / UX Design",
            "Responsive Websites",
          ].map((service, i) => (
            <div
              key={i}
              className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl 
              shadow-xl hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-3">{service}</h3>
              <p>
                Modern and high-quality web solutions using Next.js and Tailwind CSS.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section id="projects" className="px-8 py-24 bg-black/20">
        <h2 className="text-4xl font-bold text-center mb-14 text-yellow-300">
          🚀 Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Personal Portfolio",
            "Landing Page Design",
            "Admin Dashboard UI",
          ].map((project, i) => (
            <div
              key={i}
              className="bg-linear-to-br from-pink-500/40 to-purple-600/40
              backdrop-blur-xl p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-semibold mb-2">{project}</h3>
              <p>
                A stylish and responsive project built with modern frontend tools.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="px-8 py-24">
        <div className="max-w-lg mx-auto bg-white/15 backdrop-blur-xl p-10 rounded-3xl shadow-xl">
          <h2 className="text-4xl font-bold mb-8 text-yellow-300">
            💌 Contact Me
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-xl text-black"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-xl text-black"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 rounded-xl text-black"
            />
            <button className="w-full bg-yellow-400 text-black py-3 rounded-xl 
              font-semibold hover:bg-yellow-300 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="text-center py-6 bg-black/30">
        <p>© 2026 Alishba Fatima ✨ All Rights Reserved.</p>
      </footer>

    </main>
  );
}