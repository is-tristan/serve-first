import { defineQuery } from "next-sanity";

import { sanityFetch } from "@/sanity/lib/live";

const menuAdvertProjection = /* groq */ `
    image {
        asset->{
            _id
        },
        hotspot,
        crop,
        alt
    },
    title,
    description,
    link,
    linkText
`;

export const navigationQuery = defineQuery(/* groq */ `
    *[_id == "navigation"][0]{
        items[]{
            _key,
            _type,
            label,
            href,
            icon,
            _type == "menuColumnsItem" => {
                groups[]{
                    _key,
                    title,
                    links[]{
                        _key,
                        label,
                        href
                    }
                },
                advert {
                    ${menuAdvertProjection}
                }
            },
            _type == "menuCardsItem" => {
                cards[]{
                    _key,
                    label,
                    href,
                    description,
                    icon
                },
                advert {
                    ${menuAdvertProjection}
                }
            }
        }
    }
`);

export async function getNavigation() {
  const { data } = await sanityFetch({
    query: navigationQuery,
  });

  return data;
}

export const pageSeoQuery = defineQuery(/* groq */ `
    *[_type == "pageSeo" && path == $path][0]{
        title,
        description,
        noIndex
    }
`);

export async function getPageSeo(path) {
  const { data } = await sanityFetch({
    query: pageSeoQuery,
    params: { path },
    stega: false,
  });

  return data;
}

export const pageHeadingsQuery = defineQuery(/* groq */ `
    *[_type == "pageSeo" && defined(path) && defined(h1) && h1 != ""]{
        path,
        h1
    }
`);

export async function getPageHeadings() {
  const { data } = await sanityFetch({
    query: pageHeadingsQuery,
    stega: false,
  });

  return data;
}

const pageFaqProjection = /* groq */ `
    _key,
    question,
    answer
`;

export const pageFaqQuery = defineQuery(/* groq */ `
    *[_type == "pageSeo" && path == $path][0]{
        faq[] {
            ${pageFaqProjection}
        }
    }
`);

export async function getPageFaq(path) {
  const { data } = await sanityFetch({
    query: pageFaqQuery,
    params: { path },
  });

  return data?.faq?.filter((item) => item?.question && item?.answer) || [];
}

export const pageFaqsQuery = defineQuery(/* groq */ `
    *[_type == "pageSeo" && defined(path) && count(faq[defined(question) && question != "" && defined(answer) && answer != ""]) > 0]{
        path,
        faq[] {
            ${pageFaqProjection}
        }
    }
`);

export async function getPageFaqs() {
  const { data } = await sanityFetch({
    query: pageFaqsQuery,
    stega: false,
  });

  return (data || []).map((page) => ({
    path: page.path,
    faq: (page.faq || []).filter((item) => item?.question && item?.answer),
  }));
}

export const blogsQuery = defineQuery(/* groq */ `
    *[_type == "blog" && defined(slug.current)] | order(publishedAt desc) [0...3] {
        _id,
        title,
        excerpt,
        readTime,
        "slug": slug.current,
        "category": categories[0]->title,
        coverImage {
            asset->{
                _id,
                url,
                metadata {
                    lqip,
                    dimensions
                }
            },
            hotspot,
            crop,
            alt
        }
    }
`);

export async function getBlogs() {
  const { data } = await sanityFetch({
    query: blogsQuery,
  });

  return data;
}

export const relatedBlogsQuery = defineQuery(/* groq */ `
    *[_type == "blog" && defined(slug.current)] {
        _id,
        title,
        excerpt,
        readTime,
        publishedAt,
        "slug": slug.current,
        "category": categories[0]->title,
        "relevance": select($path in relatedPages => 10, 0)
            + coalesce(count((seo.tags[]->slug.current)[@ in $tags]), 0) * 4
            + coalesce(count((categories[]->slug.current)[@ in $categories]), 0) * 2
            + select(count($terms[^.title match @]) > 0 => 3, 0)
            + select(count($terms[^.excerpt match @]) > 0 => 1, 0),
        coverImage {
            asset->{
                _id,
                url,
                metadata {
                    lqip,
                    dimensions
                }
            },
            hotspot,
            crop,
            alt
        }
    } | order(relevance desc, publishedAt desc) [0...3]
`);

export async function getRelatedBlogs({
  path = "",
  tags = [],
  categories = [],
  terms = [],
}) {
  const { data } = await sanityFetch({
    query: relatedBlogsQuery,
    params: { path, tags, categories, terms },
  });

  return data;
}

export const allBlogsQuery = defineQuery(/* groq */ `
    *[_type == "blog" && defined(slug.current)] | order(publishedAt desc) {
        _id,
        title,
        excerpt,
        readTime,
        "slug": slug.current,
        "category": categories[0]->title,
        coverImage {
            asset->{
                _id,
                url,
                metadata {
                    lqip,
                    dimensions
                }
            },
            hotspot,
            crop,
            alt
        }
    }
`);

export async function getAllBlogs() {
  const { data } = await sanityFetch({
    query: allBlogsQuery,
  });

  return data;
}

export const blogBySlugQuery = defineQuery(/* groq */ `
    *[_type == "blog" && slug.current == $slug][0] {
        _id,
        title,
        excerpt,
        content[] {
            ...,
            _type == "image" => {
                asset->{
                    _id,
                    url,
                    metadata {
                        lqip,
                        dimensions
                    }
                },
                hotspot,
                crop,
                alt
            }
        },
        publishedAt,
        lastUpdated,
        readTime,
        "slug": slug.current,
        "category": categories[0]->title,
        "author": authors[0]->{
            name,
            image {
                asset->{
                    _id,
                    url,
                    metadata {
                        lqip,
                        dimensions
                    }
                },
                hotspot,
                crop
            }
        },
        coverImage {
            asset->{
                _id,
                url,
                metadata {
                    lqip,
                    dimensions
                }
            },
            hotspot,
            crop,
            alt
        },
        seo {
            title,
            description,
            noIndex
        },
        "more": *[
            _type == "blog" &&
            _id != ^._id &&
            defined(slug.current)
        ] | order(publishedAt desc) [0...3] {
            _id,
            title,
            excerpt,
            readTime,
            "slug": slug.current,
            "category": categories[0]->title,
            coverImage {
                asset->{
                    _id,
                    url,
                    metadata {
                        lqip,
                        dimensions
                    }
                },
                hotspot,
                crop,
                alt
            }
        }
    }
`);

export async function getBlogBySlug(slug) {
  const { data } = await sanityFetch({
    query: blogBySlugQuery,
    params: { slug },
  });

  return data;
}

const mediaCardProjection = /* groq */ `
    _id,
    title,
    excerpt,
    readTime,
    publishedAt,
    addExternalLink,
    url,
    "slug": slug.current,
    "hasContent": count(content) > 0,
    "category": categories[0]->title,
    coverImage {
        asset->{
            _id,
            url,
            metadata {
                lqip,
                dimensions
            }
        },
        hotspot,
        crop,
        alt
    }
`;

export const mediaQuery = defineQuery(/* groq */ `
    *[_type == "media"] | order(publishedAt desc) {
        ${mediaCardProjection}
    }
`);

export async function getMedia() {
  const { data } = await sanityFetch({
    query: mediaQuery,
  });

  return data;
}

export const mediaBySlugQuery = defineQuery(/* groq */ `
    *[_type == "media" && addExternalLink != true && slug.current == $slug][0] {
        _id,
        title,
        excerpt,
        addExternalLink,
        url,
        content[] {
            ...,
            _type == "image" => {
                asset->{
                    _id,
                    url,
                    metadata {
                        lqip,
                        dimensions
                    }
                },
                hotspot,
                crop,
                alt
            }
        },
        publishedAt,
        lastUpdated,
        readTime,
        "slug": slug.current,
        "category": categories[0]->title,
        "author": authors[0]->{
            name,
            image {
                asset->{
                    _id,
                    url,
                    metadata {
                        lqip,
                        dimensions
                    }
                },
                hotspot,
                crop
            }
        },
        coverImage {
            asset->{
                _id,
                url,
                metadata {
                    lqip,
                    dimensions
                }
            },
            hotspot,
            crop,
            alt
        },
        seo {
            title,
            description,
            noIndex
        },
        "more": *[
            _type == "media" &&
            addExternalLink != true &&
            defined(slug.current) &&
            _id != ^._id
        ] | order(publishedAt desc) [0...3] {
            ${mediaCardProjection}
        }
    }
`);

export async function getMediaBySlug(slug) {
  const { data } = await sanityFetch({
    query: mediaBySlugQuery,
    params: { slug },
  });

  return data;
}

export const testimonialsQuery = defineQuery(/* groq */ `
    *[_type == "testimonial"] | order(orderRank asc) {
        _id,
        rating,
        name,
        position,
        quote,
        companyLogo {
            asset->{
                _id,
                url,
                mimeType,
                metadata {
                    lqip,
                    dimensions
                }
            }
        }
    }
`);

export async function getTestimonials() {
  const { data } = await sanityFetch({
    query: testimonialsQuery,
  });

  return data;
}

export const logosQuery = defineQuery(/* groq */ `
    *[_type == "logo"] | order(orderRank asc) {
        _id,
        alt,
        image {
            asset->{
                _id,
                url,
                mimeType,
                metadata {
                    lqip,
                    dimensions
                }
            }
        }
    }
`);

export async function getLogos() {
  const { data } = await sanityFetch({
    query: logosQuery,
  });

  return data;
}
