"use client";
import Slider from "react-slick";
import React from "react";
import Image from "next/image";

interface DataType {
  name: string;
  imgSrc: string;
}

const postData: DataType[] = [
  {
    name: "Toyota",
    imgSrc: "/images/customers/toyota.png",
  },
  {
    name: "GEV",
    imgSrc: "/images/customers/gev.png",
  },
  {
    name: "IBM",
    imgSrc: "/images/customers/ibm.png",
  },
  {
    name: "Microsoft",
    imgSrc: "/images/customers/microsoft.png",
  },
  {
    name: "Amazon",
    imgSrc: "/images/customers/amazon.png",
  },
];

const settings = {
  dots: false,
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  speed: 4000,
  autoplaySpeed: 2000,
  cssEase: "linear",
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 450,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
  ],
};

export default function TrustedBy() {
  return (
    <div className="bg-wework py-16">
      <div className="mx-auto lg:max-w-7xl px-4">
        <div className="text-center mb-10">
          <h3 className="text-blue text-lg tracking-widest uppercase">
            Our Clients
          </h3>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-black">
            Trusted By Leading Companies
          </h2>
          <p className="text-xl text-lightblack max-w-3xl mx-auto mt-4">
            We are proud to partner with forward-thinking organizations that
            rely on our expertise to drive innovation and growth.
          </p>
        </div>
      </div>

      <Slider {...settings}>
        {postData.map((item, i) => (
          <div key={i}>
            <div className="bg-white m-3 py-8 px-6 my-6 text-center shadow-md rounded-2xl hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center">
              <div className="relative w-[160px] h-[80px] mx-auto">
                <Image
                  src={item.imgSrc}
                  alt={item.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <p className="text-lg font-semibold text-gray-700 mt-4">{item.name}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
