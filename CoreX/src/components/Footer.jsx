import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#064e3b] to-black py-24 mt-12 border-t border-gray-800">
      <div className="container mx-auto px-6">
        {/* ✅ CONTACT SECTION */}
        <div id="contact">
          {/* CTA BLOCK */}
          <div
            id="footer-cta"
            className="bg-gradient-to-r from-gray-900/50 to-black/50 p-12 rounded-3xl border border-gray-700/50 backdrop-blur-sm mb-16 flex flex-col md:flex-row justify-between items-center gap-8"
          >
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-4 font-display">
                LET&apos;S BUILD THE FUTURE TOGETHER
              </h2>
              <p className="text-gray-400 max-w-xl">
                We create innovative digital solutions that help your business grow and succeed
              </p>
            </div>

            <Link
              to="/start-project"
              className="btn-gradient px-10 py-4 rounded-full text-white font-bold tracking-wide shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all transform hover:-translate-y-1"
            >
              START YOUR PROJECT TODAY
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800/50">
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <Logo />
          </div>

          <div className="flex gap-6 mt-6 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="text-xl">In</i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="text-xl">X</i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="text-xl">Fb</i>
            </a>
          </div>

          <p className="text-gray-500 text-sm mt-4 md:mt-0">© 2026 CoreX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
