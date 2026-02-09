"use client";

import { Disclosure } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image"; 
import React from "react";
import { Bars3Icon } from "@heroicons/react/24/outline";
import Drawer from "./Drawer";
import Drawerdata from "./Drawerdata";
import Contactusform from "./Contactus";

const navigation = [
  { name: "About Us", href: "#aboutus-section", current: false },
  { name: "Services", href: "#services-section", current: false },
  { name: "Testimonial", href: "#testimonial-section", current: false },
  { name: "Blog", href: "#blog-section", current: false },
  { name: "FAQ", href: "#faq-section", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [modalIsOpen, setModalIsOpen] = React.useState(false);

  const openModal = () => {
    setModalIsOpen(true);
  };

  return (
    <Disclosure as="nav" className="navbar">
      <>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex min-h-[56px] sm:min-h-[72px] items-center">
            <div className="flex flex-1 items-center justify-between">
              <div className="flex flex-shrink-0 items-center">
                <Link href="#banner-home">
                  <Image
                    src="/logo.png"
                    alt="BITS Logo"
                    width={160} 
                    height={40}  
                    className="object-contain"
                    priority
                  />
                </Link>
              </div>
              <div className="hidden lg:flex items-center">
                <div className="flex space-x-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={classNames(
                        item.current
                          ? "bg-gray-900 text-white"
                          : "navlinks hover:text-black",
                        "px-2 sm:px-3 py-2 sm:py-3 rounded-md text-sm sm:text-base lg:text-[17px] font-normal"
                      )}
                      aria-current={item.current ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="hidden lg:flex items-center">
                <button
                  type="button"
                  onClick={openModal}
                  className="
                    text-sm sm:text-base lg:text-[17px]
                    py-2 sm:py-3
                    px-4 sm:px-6 lg:px-10
                    font-semibold
                    bg-transparent
                    navbutton
                    rounded-full
                    hover:bg-navyblue hover:text-white
                  "
                >
                  Contact Us
                </button>
              </div>
              <Contactusform
                modalIsOpen={modalIsOpen}
                setModalIsOpen={setModalIsOpen}
              />
            </div>
            <div className="flex lg:hidden">
              <Bars3Icon
                className="h-6 w-6 cursor-pointer"
                aria-hidden="true"
                onClick={() => setIsOpen(true)}
              />
            </div>
            <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
              <Drawerdata openModal={openModal} />
            </Drawer>
          </div>
        </div>
      </>
    </Disclosure>
  );
};

export default Navbar;