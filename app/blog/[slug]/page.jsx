import { blogPosts } from "../../lib/data/PostsData";
import DetailPage from "../../components/DetailPage/DetailPage";
import { SITE_URL, SITE_NAME } from '../../lib/constants';

function stripHtml(html) {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export async function generateMetadata({ params }) {
  const post = blogPosts.find(p => p.slug === params.slug);
  if (!post) return { title: 'Post Not Found' };

  const description = stripHtml(post.content).slice(0, 160) + '…';
  const title = `${post.heading} | Blog | ${SITE_NAME}`;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.imgSrc.startsWith('http') ? post.imgSrc : `${SITE_URL}${post.imgSrc}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.heading }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    alternates: { canonical: url },
    other: {
      'article:published_time': post.date,
      'article:author': post.author,
    },
  };
}

export default function BlogDetail({ params }) {
  const post = blogPosts.find(p => p.slug === params.slug);
  if (!post) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.heading,
    description: stripHtml(post.content).slice(0, 200),
    image: post.imgSrc.startsWith('http') ? post.imgSrc : `${SITE_URL}${post.imgSrc}`,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.png` } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
  };

  const item = { ...post, url: `${SITE_URL}/blog/${post.slug}` };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DetailPage item={item} />
    </>
  );
}
