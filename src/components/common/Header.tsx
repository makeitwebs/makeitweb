"use client";
import Link from "next/link";
import { SiSimilarweb } from "react-icons/si";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import '../../styles/globals.css'

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const Logo = (
    <div className="flex items-center gap-2">
      <Link href="/">
        <Image src="/logo/makesitweb.webp" alt="Makes It Web Logo" width={40} height={40} />
      </Link>
      <span className="hidden lg:inline-block text-white lg:text-md xl:text-xl font-bold leading-tight tracking-[-0.015em]">
        Makes It Web
      </span>
    </div>
  );
  const getLinkClassName = (href: string) => {
    const isActive = pathname === href;
    const baseClasses = "transition-colors text-sm font-medium leading-normal block py-2 px-3 rounded";
    const activeClasses = "text-[#256af4] hover:text-[#256af4]";
    const inactiveClasses = "text-white/80 hover:text-white lg:text-white/80 lg:hover:text-white";

    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  const MobileMenuButton = (
    <button
      className="md:hidden text-white focus:outline-none"
      onClick={() => setIsOpen(!isOpen)}
      aria-label="Toggle Menu"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
      </svg>
    </button>
  );

  return (
    <header className="flex items-center justify-between px-4 sm:px-8 py-4 rounded-3xl glassmorphism sticky top-5 mx-4 sm:mx-8 lg:mx-40 z-50">
      {Logo}
      <div className="flex items-center">
        {MobileMenuButton}
        
        <nav className="hidden md:flex items-center space-x-6 text-slate-300 text-sm font-medium">
          <Link
            href="/"
            className={getLinkClassName("/")}
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            className={getLinkClassName("/portfolio")}
          >
            Portfolio
          </Link>
          <Link
            href="/about-us"
            className={getLinkClassName("/about-us")}
          >
            About Us
          </Link>
          <Link
            href="/contact-us"
            className={getLinkClassName("/contact-us")}
          >
            Contact Us
          </Link>
          <Link
            href="/get-a-quote"
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-[#256af4] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#256af4]/90 transition-colors shadow-lg shadow-[#256af4]/30"
          >
            Get a Quote
          </Link>
        </nav>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 right-0 glassmorphism-mobile transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 bg-gray-900 opacity-100 py-2 mt-2 mx-4 rounded-xl' : 'max-h-0 opacity-0'
        }`}
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        <nav className="flex flex-col space-y-2 p-4">
          <Link
            href="/"
            className={getLinkClassName("/")}
            onClick={() => setIsOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            className={getLinkClassName("/portfolio")}
            onClick={() => setIsOpen(false)}
          >
            Portfolio
          </Link>
          <Link
            href="/about-us"
            className={getLinkClassName("/about-us")}
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/contact-us"
            className={getLinkClassName("/contact-us")}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>
          <Link
            href="/get-a-quote"
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 mt-4 bg-[#256af4] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#256af4]/90 transition-colors shadow-lg shadow-[#256af4]/30"
            onClick={() => setIsOpen(false)}
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}