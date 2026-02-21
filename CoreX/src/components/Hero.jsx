import React from "react";
import AnimatedBackground from "./AnimatedBackground";
import heroImg from "../assets/hero.png";

const Hero = () => {
  const scrollToFooterCta = () => {
    const el = document.getElementById("footer-cta");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative pt-44 pb-32 overflow-hidden flex items-center min-h-[90vh]">
      <AnimatedBackground />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 order-2 lg:order-1">
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight font-display drop-shadow-xl">
            INNOVATE.<br />
            CREATE.EXCEL
          </h1>

          <p className="text-gray-300 text-lg tracking-wide max-w-lg">
            Transforming ideas into Future-Proof Software Solutions through cutting-edge technology and design.
          </p>

          <button
            type="button"
            onClick={scrollToFooterCta}
            className="btn-gradient px-10 py-4 rounded-full text-white font-bold tracking-wide shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all transform hover:-translate-y-1"
          >
            START YOUR PROJECT
          </button>
        </div>

        <div className="relative order-1 lg:order-2 animate-float">
          <img
            src={heroImg}
            alt="Digital Innovation"
            className="w-full relative z-10 rounded-2xl shadow-2xl border border-white/10"
          />

          <div className="absolute inset-0 bg-blue-500/20 blur-3xl -z-10 rounded-full transform scale-90" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
