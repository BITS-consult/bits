"use client"
import React, { useState } from "react";
import Contactusform from '../Navbar/Contactus';

const HeroSection = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);

  const openModal = () => setModalIsOpen(true);

  return (
    <div className="py-8 px-3" id="banner-home">
    <div
      className="mx-auto max-w-7xl py-16 px-4 lg:px-10 rounded-3xl relative flex flex-col justify-center items-center"
      style={{
        backgroundImage: "url('/images/banner/hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "600px",
      }}
    >
      <div className="absolute inset-0 bg-black/50 rounded-3xl"></div>     
      <div className="relative text-center text-white max-w-4xl">
        <h1 className="text-5xl sm:text-5xl lg:text-5xl font-bold mb-6">
          AWS & Web Development Services
        </h1>
        <p className="text-[16px] max-w-[600px] mb-5 mx-auto sm:text-[16px] lg:text-[16px] mb-8">
          BITS Boston Information Technology helps businesses scale with AWS cloud solutions,
          web development, DevOps, and custom IT services.
        </p>
        <button
          className="text-sm md:text-lg font-semibold hover:shadow-xl bg-blue text-white py-3 px-8 md:py-4 md:px-10 rounded-full hover:bg-hoblue"
          onClick={openModal}
        >
          Get Free 15-min Audit
        </button>

        <Contactusform
          modalIsOpen={modalIsOpen}
          setModalIsOpen={setModalIsOpen}
        />
      </div>
    </div>
    </div>
  );
};

export default HeroSection;
