"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";

const NavbarOnly = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Recipe", href: "/#features" },
    { name: "Meal Plan", href: "/#how-it-works" },
    { name: "Nutrition Tracker", href: "/#faq" },
    { name: "How It Works", href: "/#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed left-1/2 transform -translate-x-1/2 top-3 z-50 py-4 rounded-full px-3 sm:px-10 md:px-5 flex justify-between items-center text-white text-[14px] transition-all w-[90%] max-w-7xl ${
          isSticky
            ? "bg-[#2d2f3261] bg-opacity-70 backdrop-blur-md shadow-md"
            : "bg-[#2d2f3261]"
        }`}
      >
        {/* Logo */}
        <Link href="/">
          <Image
            src="/img/yummyAI-navLogo-bgRemoved.png"
            alt="Yummy AI Header Logo"
            width={150}
            height={50}
            className="h-[80px] max-h-[40px] md:max-h-[60px] w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-5 uppercase font-bold">
          {navItems.map((item, index) => (
            <div key={index} className="relative group cursor-pointer">
              <Link
                href={item.href}
                className="relative text-[var(--color-lightyellow)] scroll-smooth transition-colors duration-300"
              >
                {item.name}
              </Link>
              <span className="absolute left-0 bottom-[-6px] h-[2px] bg-[var(--color-lightyellow)] w-0 group-hover:w-[90%] group-hover:left-[5%] transition-all duration-300" />
            </div>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-2 bg-[var(--color-lightyellow)] px-8 py-3 rounded-full cursor-pointer hover:bg-lightyellow group transition-all">
          <Link href="/#contact" className="font-bold text-gray-800 text-md">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden block text-white text-2xl p-2"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <FaBars />
        </button>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 w-full p-5 h-[95%] mt-5 rounded-2xl bg-bgblue z-50 flex flex-col items-center pt-10 lg:hidden transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close */}
        <button
          className="absolute top-4 right-4 text-white text-2xl p-2"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <FaTimes />
        </button>

        {/* Logo */}
        <div className="flex items-center justify-center mt-10 mb-8">
          <Image
            src="/img/yummyAI - navLogo-bgRemoved.png"
            alt="Yummy AI Logo"
            height={150}
            width={150}
            className="w-auto h-auto"
          />
        </div>

        {/* Mobile Nav Items */}
        <div className="w-full">
          {navItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="flex w-full text-white py-4 px-6 text-lg border-b border-white/10 hover:bg-white/5 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button (Mobile) */}
        <div className="mt-8">
          <Link href="/#contact">
            <button className="text-white font-bold px-6 py-3 bg-[#2e5799] rounded-full hover:bg-blue-600 transition-colors">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default NavbarOnly;
