import React from "react";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#0a0a0a] text-white overflow-hidden">
            <section className="relative min-h-screen flex items-center justify-center px-6 md:px-16">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1600&auto=format&fit=crop"
                        alt=""
                        className="w-full h-full object-cover opacity-30"
                    />
                </div>
                <div className="absolute inset-0 bg-black/75"></div>

                <div className="relative z-10 text-center max-w-4xl">

                    <p className="uppercase tracking-[8px] text-yellow-500 mb-4">
                        About The Brand
                    </p>

                    <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
                        TIMEVERSE
                    </h1>

                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
                        TimeVerse is a modern luxury watch ecommerce website
                        created by{" "}
                        <span className="text-yellow-500 font-semibold">
                            Tanbir Ahamed
                        </span>.
                        The platform was designed to deliver premium watch collections
                        with elegant UI, smooth shopping experience and modern design.
                    </p>

                    <div className="flex items-center justify-center gap-5 flex-wrap">

                        <button
                            onClick={() => navigate("/")}
                            className="bg-yellow-500 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition duration-300"
                        >
                            Home
                        </button>

                        <button
                            onClick={() => navigate("/signup")}
                            className="border border-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-black transition duration-300"
                        >
                            Get Started
                        </button>

                    </div>

                </div>
            </section>

            <section className="py-24 px-6 md:px-16 bg-[#111111]">

                <div className="grid md:grid-cols-2 gap-16 items-center">

                    <div>

                        <p className="uppercase tracking-[5px] text-yellow-500 mb-4">
                            About Website
                        </p>

                        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                            Premium Ecommerce Experience
                        </h2>

                        <p className="text-gray-400 text-lg leading-relaxed mb-6">
                            TimeVerse is built for luxury watch lovers who want
                            modern style, premium collections and smooth online shopping.
                        </p>

                        <p className="text-gray-400 text-lg leading-relaxed mb-8">
                            The website combines elegant visuals, responsive layouts,
                            interactive product sections and premium UI design
                            to create a high-end ecommerce experience.
                        </p>

                        <div className="space-y-5">

                            <div className="flex items-center gap-4">
                                <div className="bg-yellow-500 h-4 w-4 rounded-full"></div>

                                <p className="text-lg text-gray-300">
                                    Modern Luxury UI Design
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-yellow-500 h-4 w-4 rounded-full"></div>

                                <p className="text-lg text-gray-300">
                                    Fully Responsive Ecommerce Layout
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-yellow-500 h-4 w-4 rounded-full"></div>

                                <p className="text-lg text-gray-300">
                                    Smooth Product Showcase Experience
                                </p>
                            </div>

                        </div>

                    </div>

                    <div className="relative">

                        <img
                            src="https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=1200&auto=format&fit=crop"
                            alt=""
                            className="rounded-[40px] h-[650px] w-full object-cover"
                        />

                        <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md border border-gray-700 p-6 rounded-[25px]">

                            <h3 className="text-3xl font-bold text-yellow-500 mb-2">
                                TimeVerse
                            </h3>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6 md:px-16 bg-black">

                <div className="text-center mb-20">

                    <p className="uppercase tracking-[5px] text-yellow-500 mb-4">
                        Website Features
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        What Makes TimeVerse Special
                    </h2>

                </div>

                <div className="grid md:grid-cols-3 gap-10">

                    <div className="bg-[#161616] p-10 rounded-[30px] border border-gray-800 hover:border-yellow-500 hover:-translate-y-3 transition duration-500">

                        <div className="text-5xl mb-6">
                            ⌚
                        </div>

                        <h3 className="text-2xl font-bold mb-4">
                            Luxury Products
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Premium watch collections with elegant and modern designs.
                        </p>

                    </div>

                    <div className="bg-[#161616] p-10 rounded-[30px] border border-gray-800 hover:border-yellow-500 hover:-translate-y-3 transition duration-500">

                        <div className="text-5xl mb-6">
                            🛒
                        </div>

                        <h3 className="text-2xl font-bold mb-4">
                            Ecommerce Experience
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Smooth shopping experience with premium UI interactions.
                        </p>

                    </div>

                    <div className="bg-[#161616] p-10 rounded-[30px] border border-gray-800 hover:border-yellow-500 hover:-translate-y-3 transition duration-500">

                        <div className="text-5xl mb-6">
                            ⚡
                        </div>

                        <h3 className="text-2xl font-bold mb-4">
                            Fast & Responsive
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Optimized responsive design for desktop, tablet and mobile.
                        </p>

                    </div>

                </div>
            </section>

            <section className="py-24 px-6 md:px-16 bg-[#111111]">

                <div className="max-w-6xl mx-auto">

                    <div className="bg-gradient-to-br from-[#1a1a1a] to-[#101010] border border-gray-800 rounded-[40px] p-10 md:p-16 relative overflow-hidden">

                        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-yellow-500/10 blur-[120px] rounded-full"></div>

                        <div className="relative z-10">

                            <p className="uppercase tracking-[6px] text-yellow-500 mb-5">
                                Website Creator
                            </p>

                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                                Designed & Developed <br />
                                By Tanbir Ahamed
                            </h2>

                            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mb-12">
                                TimeVerse is a premium luxury watch ecommerce website
                                designed with modern UI aesthetics, smooth user experience
                                and elegant product showcasing.
                            </p>

                            <div className="grid md:grid-cols-3 gap-8">

                                <div className="bg-[#181818] border border-gray-800 rounded-[30px] p-8 hover:border-yellow-500 transition duration-500 hover:-translate-y-2">

                                    <div className="text-5xl mb-5">
                                        🎨
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">
                                        Modern UI Design
                                    </h3>

                                    <p className="text-gray-400 leading-relaxed">
                                        Elegant dark luxury interface with premium visual experience.
                                    </p>

                                </div>

                                <div className="bg-[#181818] border border-gray-800 rounded-[30px] p-8 hover:border-yellow-500 transition duration-500 hover:-translate-y-2">

                                    <div className="text-5xl mb-5">
                                        ⚡
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">
                                        Responsive Layout
                                    </h3>

                                    <p className="text-gray-400 leading-relaxed">
                                        Optimized for mobile, tablet and desktop screens perfectly.
                                    </p>

                                </div>

                                <div className="bg-[#181818] border border-gray-800 rounded-[30px] p-8 hover:border-yellow-500 transition duration-500 hover:-translate-y-2">

                                    <div className="text-5xl mb-5">
                                        🛒
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">
                                        Ecommerce Experience
                                    </h3>

                                    <p className="text-gray-400 leading-relaxed">
                                        Smooth shopping flow with modern product showcase sections.
                                    </p>

                                </div>

                            </div>

                            <div className="flex flex-wrap gap-5 mt-14">

                                <button
                                    onClick={() => navigate("/signup")}
                                    className="bg-yellow-500 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition"
                                >
                                    Explore Website
                                </button>

                                <button
                                    className="border border-gray-600 px-8 py-3 rounded-full font-bold hover:border-yellow-500 hover:text-yellow-500 transition"
                                >
                                    Contact Creator
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <footer className="bg-black py-14 px-6 md:px-16 border-t border-gray-800">

                <div className="grid md:grid-cols-3 gap-10">

                    <div>
                        <h2 className="text-3xl font-bold mb-4">
                            TimeVerse
                        </h2>

                        <p className="text-gray-400 leading-relaxed">
                            Modern luxury watch ecommerce website created by Tanbir Ahamed.
                        </p>
                    </div>

                    <div>

                        <h3 className="text-xl font-semibold mb-4">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-gray-400">

                            <li
                                onClick={() => navigate("/")}
                                className="hover:text-white cursor-pointer"
                            >
                                Home
                            </li>

                            <li
                                onClick={() => navigate("/login")}
                                className="hover:text-white cursor-pointer"
                            >
                                Products
                            </li>

                        </ul>

                    </div>

                    <div>

                        <h3 className="text-xl font-semibold mb-4">
                            Contact
                        </h3>

                        <p className="text-gray-400 mb-2">
                            support@timeverse.com
                        </p>

                        <p className="text-gray-400">
                            +91 9876543210
                        </p>

                    </div>

                </div>

                <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
                    © 2026 TimeVerse — All rights reserved.
                </div>

            </footer>

        </div>
    );
};

export default AboutPage;