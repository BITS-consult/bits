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
    name: "AWS",
    imgSrc: "/images/certifications/aws.png",
  },
  {
    name: "Azure",
    imgSrc: "/images/certifications/azure.png",
  },
  {
    name: "Google Cloud",
    imgSrc: "/images/certifications/gcp.png",
  },
  {
    name: "Cisco",
    imgSrc: "/images/certifications/cisco.png",
  },
  {
    name: "Linux",
    imgSrc: "/images/certifications/linux.png",
  },
  {
    name: "Kubernetes",
    imgSrc: "/images/certifications/kubernetes.png",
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

export default function CertifiedEngineers() {
  return (
    <div className="bg-wework pb-8">
      <div className="mx-auto lg:max-w-7xl px-4">
        <div className="text-center">
          <h3 className="text-blue text-lg tracking-widest uppercase">
            Expertise
          </h3>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-black">
            Certified Engineers You Can Trust
          </h2>
          <p className="text-xl text-lightblack max-w-3xl mx-auto mt-4">
            Our team consists of highly skilled and certified engineers with
            industry-recognized credentials, ensuring secure, scalable, and
            future-ready solutions for your business.
          </p>
        </div>
      </div>

      <Slider {...settings}>
        {postData.map((item, i) => (
          <div key={i}>
            <div className="bg-white m-3 py-10 my-10 text-center shadow-xl rounded-3xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-[160px] h-[160px] mx-auto">
                <Image
                  src={item.imgSrc}
                  alt={item.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <h4 className="text-2xl font-bold pt-6">{item.name}</h4>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
