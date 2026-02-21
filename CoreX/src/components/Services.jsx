import React from "react";

import devImg from "../assets/service-dev.png";
import dataImg from "../assets/service-data.png";
import uiImg from "../assets/service-ui.png";

const Services = () => {
  const scrollToFooterCta = () => {
    const el = document.getElementById("footer-cta");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const services = [
    {
      title: "SOFTWARE DEVELOPMENT",
      desc: "We build scalable, secure, and high-performance software solutions tailored to your business needs.",
      image: devImg,
    },
    {
      title: "Data Analysis",
      desc: "We transform raw data into meaningful insights that help you make smarter decisions.",
      image: dataImg,
    },
    {
      title: "UI/UX Design",
      desc: "We design intuitive and engaging user experiences that put your users first.",
      image: uiImg,
    },
  ];

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-2 font-display uppercase">OUR SERVICES</h2>
          <p className="text-gray-400 text-lg">Tailored Solutions for a Digital Future</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="glass-card rounded-[2rem] overflow-hidden group hover:border-accent/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] flex flex-col h-full transform hover:-translate-y-2"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B2C] to-transparent opacity-90" />
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="w-12 h-1 bg-accent rounded-full mb-2 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </div>
              </div>

              <div className="p-8 pt-2 flex-1 flex flex-col items-center text-center relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4 font-display">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-loose">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button
            type="button"
            onClick={scrollToFooterCta}
            className="btn-gradient px-10 py-4 rounded-full text-white font-bold tracking-wide shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all transform hover:-translate-y-1"
          >
            START YOUR PROJECT TODAY
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
