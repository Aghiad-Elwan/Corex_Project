import React, { useCallback, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  }, []);

  const goToSection = useCallback(
    (id) => (e) => {
      if (e) e.preventDefault();

      // إذا مو بالصفحة الرئيسية: روح عليها أولاً وبعدين scroll
      if (location.pathname !== "/") {
        navigate("/", { replace: false });
        setTimeout(() => {
          scrollToId(id);
        }, 80);
        setMobileMenuOpen(false);
        return;
      }

      // إذا بالـ home
      scrollToId(id);
      setMobileMenuOpen(false);
    },
    [location.pathname, navigate, scrollToId]
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-glass border-b border-gray-700/50 shadow-lg transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div
          className="flex-shrink-0 cursor-pointer"
          onClick={goToSection("home")}
          title="Go Home"
          role="button"
          tabIndex={0}
        >
          <Logo />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-8">
            {[
              { label: "HOME", id: "home" },
              { label: "PROJECTS", id: "projects" },
              { label: "SERVICES", id: "services" },
              { label: "ABOUT", id: "about" },
            ].map((item) => (
              <a
                key={item.label}
                href={`/#${item.id}`}
                onClick={goToSection(item.id)}
                className="text-gray-300 hover:text-white font-semibold text-sm tracking-widest transition-colors hover:text-accent relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CONTACT */}
          <a
            href="/#contact"
            onClick={goToSection("contact")}
            className="px-8 py-2.5 rounded-full border border-teal-500/60 text-teal-400 font-semibold hover:bg-teal-500/10 hover:border-teal-400 transition-all tracking-wider shadow-[0_0_10px_rgba(45,212,191,0.1)] hover:shadow-[0_0_20px_rgba(45,212,191,0.2)]"
          >
            CONTACT
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white hover:text-accent transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-navbar border-b border-gray-700 p-6 flex flex-col gap-4 shadow-xl">
          {[
            { label: "HOME", id: "home" },
            { label: "PROJECTS", id: "projects" },
            { label: "SERVICES", id: "services" },
            { label: "ABOUT", id: "about" },
          ].map((item) => (
            <a
              key={item.label}
              href={`/#${item.id}`}
              onClick={goToSection(item.id)}
              className="text-white text-center py-2 font-semibold tracking-wider"
            >
              {item.label}
            </a>
          ))}

          <a
            href="/#contact"
            onClick={goToSection("contact")}
            className="text-teal-400 border border-teal-500 rounded-full py-2 text-center font-bold"
          >
            CONTACT
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
