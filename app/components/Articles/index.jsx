"use client";
import Slider from "react-slick";
import React, { Component } from "react";
import Link from "next/link";
import Image from "next/image";

const postData = [
  {
    slug: "aws-cloud-migration-guide-by-bits",
    time: "7 min",
    heading: "AWS Cloud Migration: A Complete Guide by BITS Boston Information Technology",
    heading2: "",
    name: "Published by BITS",
    date: "February 12, 2025",
    imgSrc: "/images/articles/blog1.png",
  },
  {
    slug: "aws-security-best-practices-bits",
    time: "6 min",
    heading: "AWS Security Best Practices Recommended by BITS Experts",
    heading2: "",
    name: "Published by BITS",
    date: "March 03, 2025",
    imgSrc: "/images/articles/blog2.png",
  },
  {
    slug: "aws-scalability-and-cost-optimization",
    time: "5 min",
    heading: "How AWS Scalability and Cost Optimization Drive Business Growth",
    heading2: "",
    name: "Published by BITS",
    date: "March 18, 2025",
    imgSrc: "/images/articles/blog3.png",
  },
];

export default class MultipleItems extends Component {
  render() {
    const settings = {
      dots: false,
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 2,
      arrows: false,
      autoplay: false,
      speed: 500,
      cssEase: "linear",
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: true,
            dots: false,
          },
        },
        {
          breakpoint: 600,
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
      <div className="bg-lightgrey py-8" id="blog-section">
        <div className="mx-auto max-w-7xl sm:py-4 lg:px-8 ">
          <div className="text-center">
            <h3 className="text-blue text-lg font-normal tracking-widest">
              ARTICLES
            </h3>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Our latest post.
            </h3>
          </div>

          <Slider {...settings}>
            {postData.map((items, i) => (
              <div key={i}>
                <div className="bg-white m-3 px-5 pt-3 pb-12 my-10 shadow-lg rounded-3xl relative">
                  <Image
                    src={items.imgSrc}
                    alt="gaby"
                    width={450}
                    height={300}
                    className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[300px] rounded-2xl object-cover mx-auto block"
                  />

                  <Link
                    href={`/blog/${items.slug}`}
                    className="relative -top-5 w-full block"
                  >
                    <h3 className="absolute bg-blue text-white hover:bg-black hover:shadow-xl py-3 px-6 rounded-full article-img">
                      {items.time} read
                    </h3>
                  </Link>
                  <Link href={`/blog/${items.slug}`} className="block">
                    <h4 className="text-2xl font-bold pt-8 text-black hover:text-blue transition">
                      {items.heading}
                    </h4>
                  </Link>
                  <h4 className="text-2xl font-bold pt-1 text-black">
                    {items.heading2}
                  </h4>

                  <div>
                    <h3 className="text-base font-normal pt-6 pb-2 opacity-75">
                      {items.name}
                    </h3>
                    <h3 className="text-base font-normal pb-1 opacity-75">
                      {items.date}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    );
  }
}
