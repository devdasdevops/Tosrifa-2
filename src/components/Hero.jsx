import React, { useEffect, useState } from "react";
import { Parallax } from "react-scroll-parallax";
import Typewriter from "typewriter-effect";

const images = [
  "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
  "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg",
  "https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg",
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect Mobile (Parallax disable for mobile safety)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 w-full h-full overflow-hidden">

        <Parallax
          speed={isMobile ? 0 : -20}
          className="absolute inset-0 w-full h-full"
        >
          <div className="relative w-full h-screen">

            {images.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-[2000ms] ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={img}
                  alt="Garments"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

          </div>
        </Parallax>

      </div>

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 flex items-center justify-center h-full text-center px-6">
        <div className="max-w-5xl">

          <h1 className="text-[#1AB78D] text-4xl sm:text-5xl md:text-7xl lg:text-[100px] font-semibold leading-[1.05] tracking-tight">
            <Typewriter
              options={{
                strings: ["WEAVING", "WONDERFUL DREAMS"],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
                pauseFor: 2000,
              }}
            />
          </h1>

          <p className="mt-8 text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A vertically integrated apparel manufacturer where craftsmanship,
            innovation, and integrity come together to create garments trusted
            by global brands.
          </p>

          <div className="mt-12">
            <a
              href="#who-we-are"
              className="px-8 sm:px-10 py-3 sm:py-4 border border-white/40 text-white uppercase tracking-[0.3em] text-xs sm:text-sm hover:bg-white hover:text-black transition duration-300"
            >
              Explore More
            </a>
          </div>

        </div>
      </div>

      {/* ================= SCROLL INDICATOR ================= */}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.4em] uppercase">
        Scroll
      </div>

    </section>
  );
};

export default Hero;