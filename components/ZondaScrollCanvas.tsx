"use client";

import { useMotionValueEvent, MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames?: number;
    imageFolderPath?: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames = 181,
    imageFolderPath = "/images/lambo-sequence/",
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const filename = `ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
            img.src = `${imageFolderPath}${filename}`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setImagesLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [totalFrames, imageFolderPath]);

    // Draw frame function
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = images[index];

        if (!canvas || !ctx || !img) return;

        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;

        // Set canvas dimensions if not set (or on resize, managed by CSS usually but we need internal resolution)
        // We assume canvas is sized by CSS to 100vw/100vh
        // But we need to set the internal width/height to match
        if (canvas.width !== canvas.offsetWidth * dpr || canvas.height !== canvas.offsetHeight * dpr) {
            canvas.width = canvas.offsetWidth * dpr;
            canvas.height = canvas.offsetHeight * dpr;
            ctx.scale(dpr, dpr);
        }

        // Clearing canvas is good practice, though drawImage covers it if filling.
        // But specific object-fit logic needed: "contain"
        ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

        const canvasWidth = canvas.width / dpr;
        const canvasHeight = canvas.height / dpr;

        const scale = Math.min(canvasWidth / img.width, canvasHeight / img.height);
        const x = (canvasWidth / 2) - (img.width / 2) * scale;
        const y = (canvasHeight / 2) - (img.height / 2) * scale;

        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // React to scroll changes
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!imagesLoaded || images.length === 0) return;

        // Map 0-1 to 0-(totalFrames-1)
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial draw and handle resize
    useEffect(() => {
        if (imagesLoaded) {
            const frameIndex = Math.min(
                totalFrames - 1,
                Math.floor(scrollYProgress.get() * totalFrames)
            );
            renderFrame(frameIndex);
        }

        const handleResize = () => {
            if (imagesLoaded) {
                const frameIndex = Math.min(
                    totalFrames - 1,
                    Math.floor(scrollYProgress.get() * totalFrames)
                );
                renderFrame(frameIndex);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [imagesLoaded, scrollYProgress, totalFrames]);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-contain"
            style={{ display: "block" }}
        />
    );
}
