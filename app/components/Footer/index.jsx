import Image from "next/image";
import Link from "next/link";

const currentYear = new Date().getFullYear();

const Footer = () => {
    return (
        <div className="bg-black" id="first-section">
            <div className="mx-auto max-w-2xl pt-10 pb-8 px-4 lg:max-w-7xl">
                <div className='flex items-center mobile-foot-top'>
                    <div className="flex-shrink-0">
                        <Link href="/"><Image src="/logowhite.png"alt="BITS Logo" width={160}height={40} className="object-contain"/></Link>
                    </div>
                    <div className='ms-auto flex gap-2 sm:gap-4'>
                        <div className='footer-icons'>
                            <Link href="#" className="cursor-pointer">
                                <Image src={'/images/footer/vec.svg'} alt="facebook" width={15} height={20} />
                            </Link>
                        </div>
                        <div className='footer-icons'>
                            <Link href="#" className="cursor-pointer">
                                <Image src={'/images/footer/twitter.svg'} alt="twitter" width={20} height={20} />
                            </Link>
                        </div>
                        <div className='footer-icons'>
                            <Link href="#" className="cursor-pointer">
                                <Image src={'/images/footer/instagram.svg'} alt="instagram" width={20} height={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-2xl lg:max-w-7xl">
                <div className="pt-5 pb-5 px-4 sm:px-6 lg:px-4 border-solid border-t border-footer">
                    <div className="mt-4 grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 xl:gap-x-8">
                        <div>
                            <h3 className='text-center md:text-start text-offwhite text-lg'>
                                &copy; {currentYear} - All Rights Reserved by BITS Boston Information Technology
                            </h3>
                        </div>
                        <div className="flex justify-center md:justify-end">
                            <Link href="/">
                                <h3 className="text-offwhite pr-6">Privacy policy</h3>
                            </Link>
                            <Link href="/">
                                <h3 className="text-offwhite pl-6 border-solid border-l border-footer">Terms & conditions</h3>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;