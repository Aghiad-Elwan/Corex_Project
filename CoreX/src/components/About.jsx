import React from 'react';

import teamImg from "../assets/team.png";


const About = () => {
    return (
        <section id="about" className="py-24 bg-background border-t border-gray-900 relative">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-white mb-2 font-display uppercase">ABOUT US</h2>
                    <p className="text-gray-400 text-lg">Pioneering the Future of Digital Innovation</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative rounded-2xl overflow-hidden border border-gray-700 shadow-2xl group">
                        <img 
                            src={teamImg} 
                            alt="Our Team" 
                            className="w-full transform transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8 right-8">
                            <h3 className="text-2xl font-bold text-white leading-tight drop-shadow-lg font-display">
                                Pioneering the Future of <br/> <span className="text-accent">Digital Innovation</span>
                            </h3>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-6 font-display">Our Story</h3>
                            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                                <p>
                                    Born from a passion for innovation, we help businesses transform ideas into powerful digital solutions.
                                </p>
                                <p>
                                    We believe in building technology that is smart, scalable, and designed for the future. Our team of experts is dedicated to delivering excellence in every project we undertake.
                                </p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6 pt-4">
                                <div className="p-4 rounded-xl glass-card">
                                    <span className="material-symbols-outlined text-accent text-3xl mb-2">rocket_launch</span>
                                    <h4 className="text-white font-bold">Fast Delivery</h4>
                                </div>
                                <div className="p-4 rounded-xl glass-card">
                                    <span className="material-symbols-outlined text-blue-500 text-3xl mb-2">security</span>
                                    <h4 className="text-white font-bold">Secure Systems</h4>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;