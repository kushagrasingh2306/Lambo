"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { carData } from "../data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    // Opacity transforms for each section
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.2, 0.3], [0, 0, -50]);
    const heroPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.3 ? "auto" : "none"));

    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [50, 0, 0, -50]);
    const designPointerEvents = useTransform(scrollYProgress, (v) => (v > 0.3 && v < 0.7 ? "auto" : "none"));

    const engineOpacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.7, 0.8, 1], [50, 0, 0]);
    const enginePointerEvents = useTransform(scrollYProgress, (v) => (v > 0.7 ? "auto" : "none"));

    return (
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full flex flex-col justify-center">
            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
                className="absolute w-full px-6 md:px-20 flex flex-col items-center text-center"
            >
                <h1 className="font-orbitron font-bold text-5xl md:text-8xl tracking-tight mb-4 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                    {carData.hero.title.toUpperCase()}
                </h1>
                <div className="flex flex-col items-center gap-2">
                    <p className="font-rajdhani text-xl md:text-2xl text-pagani-gold font-medium">
                        {carData.hero.price}
                    </p>
                    <p className="font-rajdhani text-sm text-gray-400">
                        {carData.hero.disclaimer}
                    </p>
                </div>
                <button className="mt-8 px-8 py-3 border border-bright-gold text-bright-gold font-rajdhani uppercase tracking-widest hover:bg-bright-gold hover:text-black transition-all duration-300">
                    {carData.hero.cta}
                </button>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, y: designY, pointerEvents: designPointerEvents }}
                className="absolute w-full px-6 flex md:justify-start items-center"
            >
                <div className="max-w-xl md:ml-20 p-8 glass-panel border-l-2 border-pagani-gold bg-black/40 backdrop-blur-sm">
                    <h2 className="font-orbitron text-4xl mb-6 text-bright-gold tracking-wider">
                        {carData.design.title.toUpperCase()}
                    </h2>
                    <p className="font-rajdhani text-lg leading-relaxed text-gray-200">
                        {carData.design.text}
                    </p>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY, pointerEvents: enginePointerEvents }}
                className="absolute w-full px-6 flex md:justify-end items-center"
            >
                <div className="max-w-md md:mr-20 text-right">
                    <h2 className="font-orbitron text-4xl mb-8 text-white tracking-widest border-b border-gray-700 pb-4 inline-block">
                        {carData.engine.title.toUpperCase()}
                    </h2>
                    <div className="space-y-6">
                        {carData.engine.specs.map((spec, index) => (
                            <div key={index} className="flex flex-col items-end gap-1">
                                <span className="font-orbitron text-sm text-pagani-gold uppercase tracking-widest">
                                    {spec.label}
                                </span>
                                <span className="font-rajdhani text-3xl font-light text-white">
                                    {spec.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
