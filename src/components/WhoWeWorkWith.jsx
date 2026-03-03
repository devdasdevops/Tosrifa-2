import React from 'react';

const WhoWeWorkWith = () => {
  return (
    <section className="relative border-b border-slate-900 bg-slate-950 text-slate-50 overflow-hidden group">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/3738089/pexels-photo-3738089.jpeg?auto=compress&cs=tinysrgb&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-black/80 group-hover:bg-black/75 transition-colors duration-700" />
      </div>

      <div className="relative mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center md:px-8">
        <h2 className="text-3xl font-bold text-white md:text-5xl tracking-tight leading-tight">
          Who We Work With
        </h2>
        <p className="mt-3 text-lg font-semibold text-red-500 md:text-xl md:tracking-wide">
          Every Detail Matters
        </p>
        <p className="mt-8 text-base leading-relaxed text-gray-300 md:text-lg">
          At NTG, we do not compromise on quality. We believe in creating a flexible and
          collaborative space for our customers, so we can listen, learn and grow with every
          interaction. Our people and processes are streamlined in such a way that every minute
          detail and requirement shared by the customers is fully taken care of.
        </p>

        <button className="mt-10 px-8 py-3 rounded text-sm md:text-base font-bold text-white bg-red-600 hover:bg-red-700 shadow-lg hover:shadow-red-600/40 transition-all duration-300 transform hover:-translate-y-1">
          Explore Partners
        </button>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;
