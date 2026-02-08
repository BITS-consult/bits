import Link from 'next/link';
import Image from 'next/image';
import './whatsapp.css';

export default function WhatsApp() {
    return (
        <div className="fixed bottom-5 right-2 md:right-8 z-50">
            <Link
                href="https://wa.me/447933918005?text=Hello%2C%20I%27m%20interested%20in%20discussing%20AWS%20or%20web%20development%20with%20BITS%20Boston%20Information%20Technology."
                className="cursor-pointer"
                target="_blank"
                rel="noopener noreferrer"
            >
                <Image
                    src="/whatsapp.webp"
                    alt="whatsapp"
                    width={70}
                    height={70}
                    className='img'
                />
            </Link>
        </div>
    );
}
