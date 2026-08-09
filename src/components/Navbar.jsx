import { useEffect, useState } from "react";
import { assets } from "../assets/assets.js";
const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const closeMobileMenu = () => {
    setShowMobileMenu(false);
  };
  useEffect(()=>{
    if(showMobileMenu){
        document.body.style.overflow = "hidden"
    }else{
        document.body.style.overflow = "auto"
    }
    return()=>{
        document.body.style.overflow = "auto"
    }
  },[showMobileMenu])
  return (
    <nav className="absolute top-0 left-0 w-full z-50">
      {/* Main Navbar */}
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
        {/* Logo */}
        <img
          src={assets.logo}
          alt="Logo"
          className="w-32 md:w-auto"
        />
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7 text-white">
          <a
            href="#Header"
            className="cursor-pointer hover:text-gray-400 transition"
          >
            Home
          </a>
          <a
            href="#About"
            className="cursor-pointer hover:text-gray-400 transition"
          >
            About
          </a>
          <a
            href="#Projects"
            className="cursor-pointer hover:text-gray-400 transition"
          >
            Projects
          </a>
          <a
            href="#Testimonials"
            className="cursor-pointer hover:text-gray-400 transition"
          >
            Testimonials
          </a>
        </div>
        {/* Sign Up */}
        <button className="hidden md:block bg-white px-8 py-2 rounded-full">
          Sign Up
        </button>
        {/* Mobile Menu Icon */}
        <button
          type="button"
          className="md:hidden z-50"
          onClick={() => setShowMobileMenu(true)}
        >
          <img
            src={assets.menu_icon}
            alt="Menu"
            className="w-7 h-7"
          />
        </button>
      </div>
      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 md:hidden transition-opacity duration-300 ${
          showMobileMenu
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
        onClick={closeMobileMenu}
      />
      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-white z-[60] md:hidden shadow-2xl transform transition-transform duration-300 ease-in-out ${
          showMobileMenu
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button
            type="button"
            onClick={closeMobileMenu}
            className="cursor-pointer"
          >
            <img
              src={assets.cross_icon}
              alt="Close"
              className="w-6 h-6"
            />
          </button>
        </div>
        {/* Mobile Navigation */}
        <div className="flex flex-col items-center gap-6 mt-10 text-lg font-medium">
          <a
            href="#Header"
            onClick={closeMobileMenu}
            className="hover:text-gray-500 transition"
          >
            Home
          </a>
          <a
            href="#About"
            onClick={closeMobileMenu}
            className="hover:text-gray-500 transition"
          >
            About
          </a>
          <a
            href="#Projects"
            onClick={closeMobileMenu}
            className="hover:text-gray-500 transition"
          >
            Projects
          </a>
          <a
            href="#Testimonials"
            onClick={closeMobileMenu}
            className="hover:text-gray-500 transition"
          >
            Testimonials
          </a>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;