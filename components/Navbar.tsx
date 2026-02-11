"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-black/50 backdrop-blur-md py-4 border-white/10" : "py-6 bg-transparent"
            )}
        >
            <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="font-orbitron font-bold text-2xl tracking-wider text-white">
                    LAMBORGHINI
                </Link>
                <button className="group relative px-6 py-2 overflow-hidden border border-white/30 rounded-none hover:border-pagani-gold transition-colors duration-300">
                    <span className="relative z-10 font-rajdhani font-medium tracking-widest text-sm uppercase group-hover:text-black transition-colors duration-300">
                        Inquire Now
                    </span>
                    <div className="absolute inset-0 bg-pagani-gold transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </button>
            </div>
        </nav>
    );
}
