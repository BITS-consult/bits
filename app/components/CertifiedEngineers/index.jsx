"use client";
import Image from "next/image";

const certifications = [
  { name: "AWS", logo: "/images/certifications/aws.png" },
  { name: "Azure", logo: "/images/certifications/azure.png" },
  { name: "Google Cloud", logo: "/images/certifications/gcp.png" },
  { name: "Cisco", logo: "/images/certifications/cisco.png" },
  { name: "Linux", logo: "/images/certifications/linux.png" },
  { name: "Kubernetes", logo: "/images/certifications/kubernetes.png" },
];

const CertifiedEngineers = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-10">
          <h3 className="text-blue text-lg tracking-widest uppercase">
            Expertise
          </h3>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
            Certified Engineers You Can Trust
          </h2>
          <p className="text-xl text-lightblack max-w-3xl mx-auto mt-4">
            Our team consists of highly skilled and certified engineers with
            industry-recognized credentials, ensuring secure, scalable, and
            future-ready solutions for your business.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-16 animate-scroll whitespace-nowrap px-8">
          {[...certifications, ...certifications].map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[160px] grayscale hover:grayscale-0 transition"
            >
              <Image
                src={item.logo}
                alt={item.name}
                width={140}
                height={80}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default CertifiedEngineers;
