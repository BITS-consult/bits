"use client"
import React, { Component } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from '@heroicons/react/20/solid'

const serviceData = [
    {
        heading: "Cloud & AWS Solutions",
        imgSrc: "/images/aboutus/imgOne.svg",
        paragraph: 'We design and implement scalable AWS cloud solutions tailored to your business needs. Our team ensures secure, efficient, and high-performance cloud environments.',
        link: 'Learn more'
    },
    {
        heading: "Web Development",
        imgSrc: "/images/aboutus/imgTwo.svg",
        paragraph: 'BITS builds custom web applications that align with your business objectives. From modern frontends to scalable backends, we deliver performance and security.',
        link: 'Learn more'
    },
    {
        heading: "DevOps & Continuous Integration",
        imgSrc: "/images/aboutus/imgThree.svg",
        paragraph: 'We implement continuous integration and deployment practices to accelerate development cycles, improve collaboration, and ensure high-quality software delivery.',
        link: 'Learn more'
    },
]

export default class MultipleItems extends Component {

    render() {
        return (
            <div className="services-box bg-wework py-12" id="services-section">

                <div className='mx-auto lg:max-w-7xl sm:py-4 px-4 lg:px-8'>

                    <div className="text-center">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black my-2">AWS & Web Development Services</h3>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black opacity-50 lg:mr-48 my-2">AWS & Web Development Services</h3>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black opacity-25 lg:-mr-32 my-2">AWS & Web Development Services</h3>
                    </div>


                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-16 lg:my-8 gap-x-8 gap-y-4'>
                        {serviceData.map((item, i) => (
                            <div key={i} className='hover:bg-navyblue bg-white rounded-3xl mt-0 lg:mt-16 pt-10 pl-8 pb-10 pr-6 shadow-xl group transition duration-300 ease-in-out cursor-pointer'>
                                <h4 className='text-3xl font-semibold  text-black mb-5 group-hover:text-white'>{item.heading}</h4>
                                <Image src={item.imgSrc} alt={item.imgSrc} width={100} height={100} className="mb-5" />
                                <h4 className='text-lg font-normal text-black group-hover:text-offwhite mb-5'>{item.paragraph}</h4>
                                <Link href="#" className='text-lg font-semibold group-hover:text-white text-blue hover-underline'>
                                    {item.link}
                                    <ChevronRightIcon width={20} height={20} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        );
    }
}
