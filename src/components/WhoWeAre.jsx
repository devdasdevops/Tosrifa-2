import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Typewriter from "typewriter-effect";
import { Parallax } from "react-scroll-parallax";

const WhoWeAre = () => {
  const settings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    waitForAnimate: false,
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background */}
      {/* Background Parallax */}
<Parallax speed={-10} className="absolute inset-0">
  <div className="relative w-full h-full">
    <img
      src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
      alt="Factory Interior"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/75"></div>
  </div>
</Parallax>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl">
        <div
          className="border border-[#1AB78D]/40 bg-black/60 backdrop-blur-md 
                        p-6 sm:p-8 md:p-12 lg:p-16 
                        rounded-md shadow-2xl"
        >
          <Slider {...settings}>
            {/* -------- Slide 1 -------- */}
            <div>
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="w-8 md:w-10 h-[1px] bg-[#1AB78D]"></span>
                <h4 className="text-xs md:text-sm tracking-[0.3em] uppercase text-[#1AB78D]">
                  Who We Are
                </h4>
              </div>

              <div className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed min-h-[220px]">
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString(
                        `Since <span style="color:#1AB78D;font-weight:500;">2008</span>, NTG has been delivering premium apparel solutions to national and international brands. With vertically integrated operations and a culture rooted in accountability, we ensure precision, reliability, and long-term value.`,
                      )
                      .pauseFor(200)
                      .typeString(
                        `<br/><br/><span style="color:rgba(255,255,255,0.7);">
                        Our responsibility extends beyond production — we create sustainable impact for our associates, partners, and communities while maintaining global compliance standards and operational excellence.
                        </span>`,
                      )
                      .start();
                  }}
                  options={{
                    delay: 25,
                    deleteSpeed: 15,
                    cursor: "|",
                  }}
                />
              </div>
            </div>

            {/* -------- Slide 2 -------- */}
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-8 md:mb-12">
                Our <span className="text-[#1AB78D] font-medium">Vision</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
                <div data-aos="fade-up" data-aos-duration="1000">
                  <span className="text-[#1AB78D] text-xs md:text-sm tracking-widest">
                    01
                  </span>
                  <p className="mt-3 md:mt-4 text-white/80 text-sm sm:text-base md:text-lg">
                    To be a trusted global apparel partner delivering excellence
                    to customers.
                  </p>
                </div>

                <div data-aos="fade-up" data-aos-duration="1500">
                  <span className="text-[#1AB78D] text-xs md:text-sm tracking-widest">
                    02
                  </span>
                  <p className="mt-3 md:mt-4 text-white/80 text-sm sm:text-base md:text-lg">
                    To foster growth, safety, and opportunity for our
                    associates.
                  </p>
                </div>

                <div data-aos="fade-up" data-aos-duration="1900">
                  <span className="text-[#1AB78D] text-xs md:text-sm tracking-widest">
                    03
                  </span>
                  <p className="mt-3 md:mt-4 text-white/80 text-sm sm:text-base md:text-lg">
                    To create sustainable value for communities and the
                    environment.
                  </p>
                </div>
              </div>
            </div>

            {/* -------- Slide 3 -------- */}
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-6 md:mb-8">
                Our <span className="text-[#1AB78D] font-medium">Mission</span>
              </h3>

              <div className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto min-h-[120px]">
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString(
                        `To continuously set industry benchmarks through responsible manufacturing, innovation, operational excellence, and a commitment to delivering consistent quality that exceeds global buyer expectations.`,
                      )
                      .start();
                  }}
                  options={{
                    delay: 25, // moderate smooth speed
                    deleteSpeed: 15,
                    cursor: "|",
                  }}
                />
              </div>
            </div>
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
