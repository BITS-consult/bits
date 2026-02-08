"use client"
import Image from "next/image";
import { useState } from 'react';
import Contactusform from '../Navbar/Contactus';

const Banner = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);

    const openModal = () => {
        setModalIsOpen(true)
    }
    return (
        <div
            className="mx-auto max-w-7xl my-0 sm:py-10 px-6 lg:px-8 banner-section"
            id="banner-home"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
                <div className="z-[1]">
                    <div className="py-3 text-center lg:text-start">
                        <button className="text-blue bg-lightblue hover:shadow-xl text-xs md:text-sm font-bold px-5 py-1 rounded-3xl tracking-wider hover:text-white hover:bg-black">
                            AWS & WEB DEVELOPMENT
                        </button>
                    </div>

                    <div className="py-3 text-center lg:text-start">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-darkpurple leading-tight">
                            AWS & Web Development Services
                        </h1>

                        <p className="text-base md:text-lg font-normal mt-4 max-w-[520px] mx-auto lg:mx-0">
                            BITS Boston Information Technology helps businesses scale with AWS cloud solutions, web development, DevOps, and custom IT services.
                        </p>
                    </div>

                    <div className="my-7 text-center lg:text-start">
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

                <div className="hidden lg:flex justify-end items-center">
                    <Image
                        src="/images/banner/banner.svg"
                        alt="BITS Boston Information Technology - AWS and web development"
                        width={650}
                        height={520}
                        className="object-contain"
                        priority
                        sizes="(max-width: 1024px) 0px, 650px"
                    />
                </div>
            </div>
        </div>

    )
}

export default Banner;
