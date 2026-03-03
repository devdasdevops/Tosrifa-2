import React from "react";
import { Parallax } from "react-scroll-parallax";

const CSR = () => {
  return (
    <div className="w-full">
      {/* ================= HEADER ================= */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        {/* Header Background Parallax */}
        <Parallax speed={-12} className="absolute inset-0">
          <div className="relative w-full h-full">
            <img
              src="https://images.pexels.com/photos/4622424/pexels-photo-4622424.jpeg"
              alt="CSR"
              className="w-full h-full object-cover"
            />
          </div>
        </Parallax>

        {/* Dark + Green Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-[#0f3d2e]/60 to-[#1AB78D]/40"></div>

        <h1
          data-aos="fade-up"
          data-aos-duration="1500"
          className="relative z-10 text-white text-5xl md:text-7xl font-semibold tracking-wide text-center"
        >
          CSR &{" "}
          <span className="text-[#1AB78D] font-medium">Sustainability</span>
        </h1>
      </section>

      {/* ================= MAIN SECTION ================= */}
      <section className="relative py-24 px-6 md:px-12 overflow-hidden">
        {/* Soft Green Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f3d2e]/10 via-white to-[#1AB78D]/10"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Big Heading */}
          <h2 className="text-4xl md:text-6xl font-light text-gray-400 mb-10">
            Every Action Matters
          </h2>

          {/* Sub Heading */}
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            className="text-[#145c43] text-lg md:text-xl max-w-4xl mb-16 leading-relaxed"
          >
            NTG was established to be a part of something bigger than itself. We
            continuously uphold that promise and responsibility every day by
            giving back to our communities.
          </p>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* LEFT CONTENT */}
            <div className="space-y-8 text-gray-700 text-lg leading-relaxed">
              <p data-aos="fade-up" data-aos-duration="1000">
                NTG believes that every small action can have an enormous impact
                on society. That is why we ensure sustainable corporate social
                responsibility initiatives are a core part of our business
                philosophy.
              </p>

              <p
                data-aos="fade-up"
                data-aos-duration="1300"
                className="italic text-gray-500"
              >
                Our orientation to satisfy business requirements is one of our
                core competencies and plays a significant role in customer
                lock-in.
              </p>

              <p data-aos="fade-up" data-aos-duration="1500">
                From in-house green business practices to external community
                initiatives, we strive to create positive change through
                everything we do and contribute towards communities whose
                perseverance and dedication inspire us every day.
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">
              <Parallax speed={30}>
  <div className="relative">
    <img
      src="https://images.pexels.com/photos/4440870/pexels-photo-4440870.jpeg"
      alt="Community Work"
      className="rounded-xl shadow-2xl object-cover w-full h-[400px]"
    />
    <div className="absolute inset-0 rounded-xl border border-[#1AB78D]/30"></div>
  </div>
</Parallax>

              {/* Subtle overlay accent */}
              <div className="absolute inset-0 rounded-xl border border-[#1AB78D]/30"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CSR;
