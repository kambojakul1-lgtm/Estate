import React from "react";
import { assets } from "../assets/assets";
const Footer = () => {
  return (
    <footer
      id="Footer"
      className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden"
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between gap-10">

        {/* Logo & Description */}
        <div className="w-full md:w-1/3">
          <img
            src={assets.logo_dark}
            alt="Estate Logo"
            className="w-32"
          />

          <p className="text-gray-400 mt-4 leading-relaxed">
            Estate is a group of dedicated real estate agents committed to
            providing the best services to our clients. We help you find the
            perfect property that fits your needs and lifestyle.
          </p>
        </div>

        {/* Company Links */}
        <div className="w-full md:w-1/5">
          <h3 className="text-white text-lg font-bold mb-4">
            Company
          </h3>

          <ul className="flex flex-col gap-3 text-gray-400">
            <li>
              <a
                href="#Header"
                className="hover:text-white transition-colors duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#About"
                className="hover:text-white transition-colors duration-300"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#Projects"
                className="hover:text-white transition-colors duration-300"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#Testimonials"
                className="hover:text-white transition-colors duration-300"
              >
                Testimonials
              </a>
            </li>

            <li>
              <a
                href="#Contact"
                className="hover:text-white transition-colors duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="w-full md:w-1/3">
          <h3 className="text-white text-lg font-bold mb-4">
            Subscribe to our newsletter
          </h3>

          <p className="text-gray-400 mb-4 leading-relaxed">
            Subscribe to our newsletter to get the latest news and updates
            from us.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full border border-gray-600 bg-gray-800 text-white placeholder-gray-400 rounded py-3 px-4 outline-none focus:border-blue-500 transition-colors"
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded transition-colors duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="container mx-auto mt-10 border-t border-gray-700 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Estate. All rights reserved.
          </p>

          <div className="flex gap-6 text-gray-500 text-sm">
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
