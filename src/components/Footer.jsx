import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useNavigate } from "react-router";

const Footer = () => {
  const navigate = useNavigate()
  const handleTop = ()=>{
    navigate('/')
  }
  return (
    <footer className="relative bg-[#0f3d2e] text-white pt-20 pb-10 overflow-hidden">

      {/* Subtle Background Lines */}
      <div className="absolute inset-0 opacity-10">
        <svg
          viewBox="0 0 800 400"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <polyline
            points="0,300 200,200 400,280 600,150 800,260"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-16 mb-4">

        {/* LEFT */}
        <div>
          <h2 data-aos="fade-up" data-aos-duration="1000" className="text-2xl font-semibold tracking-wide mb-6">
            NTG <span className="text-[#1AB78D]">Garments Group</span>
          </h2>

          <p data-aos="fade-up" data-aos-duration="1500" className="text-white/70 leading-relaxed mb-6">
            Delivering premium quality apparel manufacturing solutions
            with sustainable production, innovation and global compliance
            standards.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mb-8">
            {[FaFacebookF, FaLinkedinIn, FaInstagram, FaXTwitter].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-white/30 rounded-md hover:bg-[#1AB78D] hover:border-[#1AB78D] transition duration-300"
                >
                  <Icon size={16} />
                </a>
              )
            )}
          </div>

          <button onClick={handleTop} className="border border-white/40 px-6 py-2 text-sm uppercase tracking-widest hover:bg-white hover:text-[#0f3d2e] transition duration-300">
            ↑ Back To Top
          </button>
        </div>

        {/* SITE MAP */}
        <div>
          <h3 data-aos="fade-up" data-aos-duration="1100" className="text-lg font-semibold mb-6">Site Map</h3>
          <ul className="space-y-3 text-white/70">
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Home</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">About Us</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Our Companies</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Sustainability</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Production</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Contact</li>
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h3 data-aos="fade-up" data-aos-duration="1100" className="text-lg font-semibold mb-6">Legal</h3>
          <ul className="space-y-3 text-white/70">
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Privacy Policy</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Terms of Service</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Compliance Policy</li>
            <li data-aos="fade-up" data-aos-duration="1500" className="hover:text-[#1AB78D] transition">Code of Conduct</li>
          </ul>
        </div>
      </div>

      {/* Bottom Gold Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-[#d4a037] py-3 text-center text-sm text-black">
        © 2026 NTG Garments Group. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;