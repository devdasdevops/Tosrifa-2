import React, { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { Name: "Who We Are", path: "/whoweare" },
    { Name: "What We Do", path: "/whatwedo" },
    { Name: "Who We Work With", path: "/whoweworkwith" },
    { Name: "CSR", path: "/csr" },
    { Name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="fixed top-4 left-0 w-full z-50 px-4">
      <div className="relative mx-auto max-w-6xl flex items-center justify-between px-5 md:px-8 py-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

        {/* Logo */}
        <div className="text-white font-serif text-lg md:text-2xl tracking-wider">
          <Link to="/">
            <span className="text-[#1AB78D]">TOSRIFA</span> GROUP
          </Link>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-[0.1em] text-white font-semibold">
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              className="hover:text-[#1AB78D] transition duration-300"
            >
              {item.Name}
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`absolute top-[110%] left-0 w-full rounded-2xl bg-black/60 backdrop-blur-xl border border-white/30 shadow-xl transition-all duration-500 overflow-hidden md:hidden ${
            open ? "max-h-96 opacity-100 py-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-6 text-white uppercase tracking-widest text-sm font-semibold">
            {navItems.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                onClick={() => setOpen(false)}
                className="hover:text-[#1AB78D] transition duration-300"
              >
                {item.Name}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;