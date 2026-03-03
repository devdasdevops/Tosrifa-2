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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden parallax-wrapper">

      {/* Background Images */}
    <Parallax speed={-20} className="absolute inset-0">
        <div className="relative h-screen w-full">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-[2000ms] ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60"></div>
            </div>
          ))}
        </div>
      </Parallax>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-6 parallax-content">
        <div className="max-w-5xl">
          
          {/* <h1 className="text-white text-5xl md:text-7xl lg:text-[110px] font-light leading-[1.05] tracking-tight">
            WEAVING <br />
            <span className="text-[#1AB78D] font-semibold">
              WONDERFUL DREAMS
            </span>
          </h1> */}

          <h1 className="text-[#1AB78D] text-5xl md:text-7xl lg:text-[110px] font-semibold leading-[1.05] tracking-tight">
            <Typewriter
                options={{
                  strings: ["WEAVING ", "WONDERFUL DREAMS"],
                  autoStart: true,
                  loop: true,
                  delay: 40,
                  deleteSpeed: 20,
                  pauseFor: 2500,
                }}
            />
          </h1>

          <p className="mt-8 text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            A vertically integrated apparel manufacturer where craftsmanship,
            innovation, and integrity come together to create garments trusted
            by global brands.
          </p>

          <div className="mt-12">
            <a
              href="#who-we-are"
              className="px-10 py-4 border border-white/40 text-white uppercase tracking-[0.3em] text-sm hover:bg-white hover:text-black transition duration-300"
            >
              Explore More
            </a>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.4em] uppercase">
        Scroll
      </div>
    </section>
  );
};

export default Hero;