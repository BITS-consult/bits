import Image from "next/image";

const Dedicated = () => {
    return (
        <div className="relative pb-8">

            <Image src="/images/dedicated/spiral.svg" height={272} width={686} alt="spiral-design" className="absolute left-0 hidden lg:block -z-10" />

            <div className='mx-auto max-w-7xl px-4 lg:mt-8 mb-30 pt-4 sm:pt-4 lg:px-8'>
                <div className='grid grid-cols-1 md:grid-cols-2'>

                    <div className="relative w-full max-w-[416px] h-[530px] mx-auto md:mx-0 rounded-[20px] overflow-hidden">
                        <Image src="/images/dedicated/manVector.png" alt="dedicated-image" fill className="object-cover object-top" priority/>
                    </div>

                    <div className="relative pt-0 md:pt-8 lg:pt-0 px-2 lg:px-0">
                        <Image src="images/dedicated/comma.svg" alt="comma-image" width={200} height={106} className="absolute comma-pos hidden lg:block" />
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl pt-4 font-bold sm:leading-tight mt-5 text-center lg:text-start">Driving Business Growth with AWS and Web Development</h2>
                        <p className="font-medium text-lightblack text-xl mt-5 text-center lg:text-start">At <strong>BITS Boston Information Technology</strong>, we specialize in delivering secure, scalable AWS cloud solutions and custom web development. As a trusted AWS and web development services partner, we help businesses streamline operations, optimize infrastructure, and leverage cutting-edge technologies to drive innovation and growth. Every project is executed with precision, strategic insight, and a focus on measurable results.</p>
                        <p className="text-2xl font-semibold mt-5 lg:ml-32 preline text-center lg:text-start">Muneeb, CEO</p>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Dedicated;
