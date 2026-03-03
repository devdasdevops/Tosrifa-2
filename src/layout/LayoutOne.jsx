import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LayoutOne = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <Outlet />

      <Footer/>
    </div>
  );
};

export default LayoutOne;