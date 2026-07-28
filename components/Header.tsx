"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";


export default function Header() {
const [menuOpen, setMenuOpen] = useState(false);
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 30);

  window.addEventListener("scroll", onScroll);

  return () => window.removeEventListener("scroll", onScroll);
}, []);

  return ( 
    <>
    <header
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
    scrolled
      ? "bg-black/80 backdrop-blur-xl border-b border-yellow-500/20 py-4"
      : "bg-transparent py-6"
  }`}
>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
        <h1 className="text-3xl font-bold text-yellow-500">
          TMS
        </h1>

        <nav className="hidden md:flex gap-10 text-gray-300">

  <a
    href="#home"
    className="relative transition hover:text-yellow-500 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-yellow-500 after:transition-all hover:after:w-full"
  >
    Bosh sahifa
  </a>

  <a
    href="#products"
    className="relative transition hover:text-yellow-500 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-yellow-500 after:transition-all hover:after:w-full"
  >
    Mahsulotlar
  </a>

  <a
    href="#about"
    className="relative transition hover:text-yellow-500 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-yellow-500 after:transition-all hover:after:w-full"
  >
    Biz haqimizda
  </a>

  <a
    href="#contact"
    className="relative transition hover:text-yellow-500 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-yellow-500 after:transition-all hover:after:w-full"
  >
    Kontakt
  </a>

</nav>

        <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Qo'ng'iroq qilish
        </button>
        
<button
  onClick={() => setMenuOpen(true)}
  className="md:hidden text-yellow-500"
>
  <Menu size={30} />
</button>

      </div>
    </header> 
    {menuOpen && (
  <div className="fixed inset-0 z-[999] bg-black/95 backdrop-blur-2xl flex flex-col justify-center items-center gap-10">

    <button
      className="absolute top-8 right-8 text-yellow-500"
      onClick={() => setMenuOpen(false)}
    >
      <X size={32} />
    </button>

    <a href="#hero" onClick={() => setMenuOpen(false)} className="text-4xl font-bold hover:text-yellow-500">
      Bosh sahifa
    </a>

    <a href="#products" onClick={() => setMenuOpen(false)} className="text-4xl font-bold hover:text-yellow-500">
      Mahsulotlar
    </a>

    <a href="#about" onClick={() => setMenuOpen(false)} className="text-4xl font-bold hover:text-yellow-500">
      Biz haqimizda
    </a>

    <a href="#contact" onClick={() => setMenuOpen(false)} className="text-4xl font-bold hover:text-yellow-500">
      Kontakt
    </a>

    <a
      href="tel:+998882440004"
      className="mt-10 rounded-xl bg-yellow-500 px-8 py-4 text-black font-bold"
    >
      Qo'ng'iroq qilish
    </a>

  </div>
)}

 </>   
  );

  
}