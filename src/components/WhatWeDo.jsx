import React, { useState } from "react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Parallax } from "react-scroll-parallax";

const companies = {
  til: {
    name: "Tosrifa Industries Ltd",
    headerImage:
      "https://images.pexels.com/photos/7466531/pexels-photo-7466531.jpeg", // fabric
    contentImage:
      "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
    desc: `Leading sustainable garment manufacturing through innovation
    and advanced textile engineering.`,
    points: [
      "Publicly listed since 2002",
      "Strong compliance & sustainability focus",
      "20,000+ pieces daily production",
    ],
  },
  northern: {
    name: "Northern Corporation Ltd",
    headerImage:
      "https://images.pexels.com/photos/461428/pexels-photo-461428.jpeg", // textile machine
    contentImage:
      "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
    desc: `Advanced apparel production facility delivering premium
    quality garments to global brands.`,
    points: [
      "Automated production lines",
      "Global buyer partnerships",
      "Eco-conscious manufacturing",
    ],
  },
  fashion: {
    name: "Fashion Asia Ltd",
    headerImage:
      "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg", // clothing rack
    contentImage:
      "https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg",
    desc: `Trend-driven fashion manufacturing with precision,
    creativity and reliability.`,
    points: [
      "Creative product development",
      "Integrated supply chain",
      "Skilled workforce",
    ],
  },
};

const WhatWeDo = () => {
  const [active, setActive] = useState("til");
  const [open, setOpen] = useState(true);

  const company = companies[active];

  // AOS
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="w-full">
      {/* ================= HEADER ================= */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden transition-all duration-700">
        {/* Header Background Parallax */}
        <Parallax speed={-8} className="absolute inset-0">
          <div className="relative w-full h-full">
            <img
              key={company.headerImage}
              src={company.headerImage}
              alt=""
              className="w-full h-full object-cover transition-all duration-700"
            />
          </div>
        </Parallax>

        {/* Greenish Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b2e23]/75 via-[#0f3d2e]/60 to-[#1AB78D]/0"></div>

        <h1
          data-aos="fade-up"
          data-aos-duration="1500"
          className="relative z-10 text-white text-5xl md:text-7xl font-semibold tracking-wide text-center"
        >
          What <span className="text-[#1AB78D] font-medium">We Do</span>
          <div className="mt-4 text-lg md:text-2xl text-white/80 font-medium">
            {company.name}
          </div>
        </h1>
      </section>

      {/* ================= MAIN SECTION ================= */}
      <section className="relative py-20 px-6 md:px-12 overflow-hidden">
        {/* Background */}
        <Parallax speed={-8} className="absolute inset-0">
          <div className="relative w-full h-full">
            <img
              src="https://images.pexels.com/photos/7679798/pexels-photo-7679798.jpeg"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/30"></div>
          </div>
        </Parallax>

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {/* LEFT DROPDOWN */}
          <div className="md:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl overflow-hidden">
              <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center px-6 py-4 bg-[#1AB78D]/80 text-white uppercase tracking-widest text-sm"
              >
                Our Companies
                <span className="text-lg">{open ? "−" : "+"}</span>
              </button>

              <div
                className={`transition-all duration-500 overflow-hidden ${
                  open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {Object.keys(companies).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActive(key)}
                    className={`w-full text-left px-6 py-4 text-sm uppercase tracking-wide transition duration-300
                    ${
                      active === key
                        ? "bg-[#1AB78D] text-white"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {companies[key].name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-8 md:p-12 shadow-2xl transition-all duration-500">
              <h2
                data-aos="fade-up"
                data-aos-duration="1000"
                className="text-3xl md:text-4xl font-medium text-white mb-6"
              >
                {company.name}
              </h2>

              <p
                data-aos="fade-up"
                data-aos-duration="1400"
                className="text-white/80 text-lg leading-relaxed mb-8"
              >
                {company.desc}
              </p>

              <div
                data-aos="fade-up"
                data-aos-duration="1600"
                className="space-y-4 mb-10"
              >
                {company.points.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 bg-[#1AB78D] rounded-full"></span>
                    <p className="text-white/75">{point}</p>
                  </div>
                ))}
              </div>

              <img
                key={company.contentImage}
                src={company.contentImage}
                alt=""
                className="w-full h-[350px] object-cover rounded-xl shadow-2xl transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatWeDo;
