import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RootLayout = () => {
                return (
                  <div className="bg-[#a2d5c8]">
                    <Navbar></Navbar>
                    <Outlet></Outlet>
                    <Footer></Footer>
                  </div>
                );
};

export default RootLayout;