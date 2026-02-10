"use client";
import Slider from "react-slick";
import React, { Component } from "react";
import Image from "next/image";

// CAROUSEL DATA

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
export default class MultipleItems extends Component {
  render() {
    const settings = {
      dots: false,
      infinite: true,
      slidesToShow: 5,
      // centerMode: true,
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

    return (
      <div className="bg-wework pb-8">
        <div className="mx-auto lg:max-w-7xl">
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
          {postData.map((items, i) => (
            <div key={i}>
              <div className="bg-white m-3 py-14 my-10 text-center shadow-xl rounded-3xl">
                <div className="relative">
                  <div className="relative w-[200px] h-[200px] mx-auto rounded-full overflow-hidden shadow-lg">
                    <Image
                      src={items.imgSrc}
                      alt={items.name}
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>
                <h4 className="text-3xl font-bold pt-14">{items.name}</h4>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    );
  }
}
