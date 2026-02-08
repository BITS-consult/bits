import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '../lib/data/PostsData';
import { SITE_URL, SITE_NAME } from '../lib/constants';

export const metadata = {
  title: `Blog — AWS & Web Development Insights | ${SITE_NAME}`,
  description: 'Read our blog on AWS, cloud computing, web development, and digital strategy. Tips and insights from BITS Boston Information Technology.',
  openGraph: {
    title: `Blog — AWS & Web Development | ${SITE_NAME}`,
    description: 'AWS, web development, and digital strategy insights from BITS Boston Information Technology.',
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `Blog | ${SITE_NAME}`,
    description: 'AWS and web development insights.',
  },
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-lightgrey">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:py-28 lg:px-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-4">
          Blog
        </h1>
        <p className="text-center text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Insights on AWS, web development, and digital strategy from BITS Boston Information Technology.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition"
            >
              <div className="relative h-48 sm:h-56">
                <Image
                  src={post.imgSrc}
                  alt={post.heading}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <span className="text-blue text-sm font-medium">{post.date}</span>
                <h2 className="text-xl font-semibold mt-2 text-gray-900 group-hover:text-blue transition line-clamp-2">
                  {post.heading}
                </h2>
                <p className="text-gray-600 text-sm mt-2">{post.time} read</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
