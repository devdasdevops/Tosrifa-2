import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';

const LayoutOne = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Preloader>
          <Navbar />
          <Outlet />
          <Footer/>
      </Preloader>
    </div>
  );
};

export default LayoutOne;