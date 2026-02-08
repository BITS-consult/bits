import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from '@heroicons/react/20/solid'

const Aboutdata = [
    {
        heading: "About us.",
        imgSrc: "/images/aboutus/imgOne.svg",
        paragraph:
            "BITS Boston Information Technology is an AWS and web development services company. We help businesses leverage cloud solutions, web development, DevOps, and custom IT services for growth and efficiency.",
        link: "Learn more",
        href:"#team-section",
    },
    {
        heading: "Services.",
        imgSrc: "/images/aboutus/imgTwo.svg",
        paragraph:
            "We offer AWS cloud solutions, web development, cloud migration, DevOps, cybersecurity, and managed IT services. Our goal is to empower businesses with scalable, secure technology solutions.",
        link: "Learn more",
        href:"#services-section",
    },
    {
        heading: "Our Works.",
        imgSrc: "/images/aboutus/imgThree.svg",
        paragraph:
            "We deliver outstanding AWS and web development solutions for our clients. From cloud implementations to custom web applications, our work drives measurable efficiency, security, and business growth.",
        link: "Learn more",
        href:"#projects-section",
    },
];

const Aboutus = () => {
    return (
        <div id="aboutus-section">
            <div className="mx-auto max-w-7xl px-4 py-16 lg:px-10 bg-lightgrey rounded-3xl relative">
                <Image
                    src="/images/aboutus/dots.svg"
                    width={100}
                    height={100}
                    alt="dots-image"
                    className="absolute bottom-1 -left-20"
                />

                <h3 className="text-center text-blue text-sm md:text-base tracking-widest mb-2">
                    ABOUT US
                </h3>
                <h4 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold mb-12">
                    Know more about us.
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                    {Aboutdata.map((item, i) => (
                        <div
                            key={i}
                            className="hover:bg-navyblue bg-white rounded-3xl pt-8 px-6 pb-8 shadow-xl group transition duration-300 ease-in-out cursor-pointer"
                        >
                            <h4 className="text-2xl sm:text-3xl font-semibold text-black mb-4 group-hover:text-white">
                                {item.heading}
                            </h4>
                            <Image
                                src={item.imgSrc}
                                alt={item.imgSrc}
                                width={100}
                                height={100}
                                className="mb-4"
                            />
                            <p className="text-base sm:text-lg text-black group-hover:text-offwhite mb-4">
                                {item.paragraph}
                            </p>
                            <Link
                                href={item.href}
                                className="text-base sm:text-lg font-semibold group-hover:text-white text-blue flex items-center gap-1 hover:underline"
                            >
                                {item.link}
                                <ChevronRightIcon width={20} height={20} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Aboutus;
