"use client";

import { useEffect, useState } from "react";
import { Menu, X, Search } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#101820]/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-8 py-6">
        
    
        <h1 className="text-xl font-bold tracking-[0.3em]">
          BANDUNG
        </h1>

        
        <div className="hidden gap-8 text-sm text-white/80 md:flex">
          <a className="cursor-pointer hover:text-white transition">
            Destination
          </a>

          <a className="cursor-pointer hover:text-white transition">
            Culture
          </a>

          <a className="cursor-pointer hover:text-white transition">
            Gallery
          </a>

          <a className="cursor-pointer hover:text-white transition">
            Contact
          </a>
        </div>

        
        <div className="flex items-center gap-4">
          <Search
            size={22}
            className="cursor-pointer hover:text-[#E86A33] transition"
          />

        
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? "max-h-96 border-t border-white/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-6 bg-[#101820]/95 px-8 py-6 backdrop-blur-xl">
          <a className="cursor-pointer text-white/80 hover:text-white">
            Destination
          </a>

          <a className="cursor-pointer text-white/80 hover:text-white">
            Culture
          </a>

          <a className="cursor-pointer text-white/80 hover:text-white">
            Gallery
          </a>

          <a className="cursor-pointer text-white/80 hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}