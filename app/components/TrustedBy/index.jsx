import Image from "next/image";

const customers = [
  { name: "Toyota", logo: "/images/customers/toyota.png" },
  { name: "GEV", logo: "/images/customers/gev.png" },
  { name: "IBM", logo: "/images/customers/ibm.png" },
  { name: "Microsoft", logo: "/images/customers/microsoft.png" },
  { name: "Amazon", logo: "/images/customers/amazon.png" },
  { name: "Oracle", logo: "/images/customers/oracle.png" },
];

const TrustedBy = () => {
  return (
    <section className="bg-lightgrey py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-blue text-lg tracking-widest uppercase">
            Our Clients
          </h3>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
            Trusted by Leading Companies
          </h2>
          <p className="text-xl text-lightblack max-w-3xl mx-auto mt-4">
            We are proud to have partnered with globally recognized brands and
            innovative organizations across multiple industries.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {customers.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition grayscale hover:grayscale-0"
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
    </section>
  );
};

export default TrustedBy;