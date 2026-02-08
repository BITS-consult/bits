"use client";

import Image from "next/image";
import { notFound, usePathname } from "next/navigation";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

export default function DetailPage({ item }) {
    const pathname = usePathname();

    if (!item) return notFound();

    const isProject = pathname?.includes("/projects/");

    return (
        <div className="bg-lightgrey py-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="relative mx-auto w-full mb-10 md:mb-16 h-[580px] sm:h-[50vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-lg">

                    <Image
                        src={item.imgSrc}
                        alt={item.heading}
                        fill
                        className="object-cover object-top"
                        priority
                    />

                    <div className="absolute inset-0 bg-black/40" />

                    {isProject && (
                        <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute top-4 right-6 z-20 bg-white rounded-lg shadow-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-100 transition"
                        >
                            <ArrowTopRightOnSquareIcon className="w-5 h-5 text-blue" />
                            <span className="text-sm font-semibold text-black">
                                View Project
                            </span>
                        </a>
                    )}

                    <div className="absolute inset-0 flex items-end">
                        <div className="p-6 md:p-10 lg:p-14 max-w-2xl">
                            {item.time && (
                                <span className="inline-block bg-blue text-white text-sm px-4 py-1 rounded-full mb-4">
                                    {item.time} read
                                </span>
                            )}

                            {isProject ? (
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
                                >
                                    {item.heading}
                                    <ArrowTopRightOnSquareIcon className="w-7 h-7 ml-2" />
                                </a>
                            ) : (
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                                    {item.heading}
                                </h1>
                            )}

                            {item.heading2 && (
                                <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
                                    {item.heading2}
                                </h2>
                            )}

                            {(item.author || item.date) && (
                                <p className="text-white/80 mt-4 text-sm">
                                    {item.author} {item.author && item.date ? "•" : ""} {item.date}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mx-auto w-full bg-white rounded-3xl shadow-lg p-8 md:p-12">
                    <div
                        className="text-lg leading-8 text-gray-700 space-y-3"
                        dangerouslySetInnerHTML={{ __html: item.content }}
                    />
                </div>
            </div>
        </div>
    );
}
