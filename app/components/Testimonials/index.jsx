"use client"
import Slider from "react-slick";
import React, { Component } from "react";
import { StarIcon } from '@heroicons/react/24/solid';
import Image from "next/image";

const postData = [
    {
        name: "Sophia Green",
        profession: 'Marketing Manager, BrightWave',
        comment: 'Working with BITS Boston Information Technology was a game-changer. They understood our goals and delivered AWS and web solutions that boosted our online presence.',
        imgSrc: '/images/testimonial/user-female.png',
    },
    {
        name: "Ethan Carter",
        profession: 'Founder, Elevate Studios',
        comment: 'BITS brought our vision to life with AWS cloud solutions and a sleek, user-friendly web presence. Their professionalism and expertise made the process seamless.',
        imgSrc: '/images/testimonial/user-male.png',
    },
    {
        name: "Lily Thompson",
        profession: 'Director, Horizon Ventures',
        comment: 'BITS Boston Information Technology provided exceptional AWS and web development service. Their creativity and expertise truly stand out.',
        imgSrc: '/images/testimonial/user-female.png',
    },
]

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
            autoplaySpeed: 2000,
            cssEase: "linear",
            responsive: [
                {
                    breakpoint: 1200,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        infinite: true,
                        dots: false
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                        infinite: true,
                        dots: false
                    }
                },
                {
                    breakpoint: 450,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        infinite: true,
                        dots: false
                    }
                }
            ]
        };


        return (
            <div className="bg-testimonial py-8" id="testimonial-section">
                <div className='mx-auto max-w-7xl sm:py-4 lg:px-8 '>

                    <div className="text-center pt-40 sm:pt-0">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black my-3">See what others are saying.</h3>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black text-opacity-50 lg:mr-48 my-4">See what others are saying.</h3>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black text-opacity-25 lg:-mr-32 my-4">See what others are saying.</h3>
                    </div>


                    <Slider {...settings}>
                        {postData.map((items, i) => (
                            <div key={i} className="relative">
                                <div className='bg-white test-sha m-3 p-10 my-20 rounded-3xl'>
                                    <Image src={items.imgSrc} alt={items.imgSrc} width={71} height={71} className="inline-block m-auto absolute test-pos" />
                                    <h4 className='text-base font-medium text-testColor my-4'>{items.comment}</h4>
                                    <hr style={{ color: "lightgrey" }} />
                                    <div className="flex justify-between">
                                        <div>
                                            <h3 className='text-base font-medium pt-4 pb-2'>{items.name}</h3>
                                            <h3 className='text-xs font-medium  pb-2 opacity-50'>{items.profession}</h3>
                                        </div>
                                        <div className="flex">
                                            <StarIcon width={20} className="star" />
                                            <StarIcon width={20} className="star" />
                                            <StarIcon width={20} className="star" />
                                            <StarIcon width={20} className="star" />
                                            <StarIcon width={20} className="star" />
                                        </div>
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
