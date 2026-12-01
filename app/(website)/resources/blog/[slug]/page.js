// Next
import { notFound } from "next/navigation"

// Components
import BlogHeader from "./components/blog-header"
import BlogContent from "./components/blog-content"
import BlogMore from "./components/blog-more"
import CtaBannerOne from "@/components/sections/cta-banners/cta-banner-1"
import Testimonials from "@/components/sections/testimonials/testimonials"

// Sanity
import { getBlogBySlug } from "@/sanity/lib/queries"

import JsonLd from "@/seo/json-ld"
import { getBlogPageSchema } from "@/seo/blog-schema"
import { getCanonicalSiteUrl } from "@/seo/site-url"

// Styles
import styles from "@/styles/components/screens/resources/blog.module.scss"

export async function generateMetadata({ params }) {
    const { slug } = await params
    const blog = await getBlogBySlug(slug)

    if (!blog) {
        return {}
    }

    const title = blog.seo?.title || blog.title
    const description = blog.seo?.description || blog.excerpt
    const canonicalUrl = `${getCanonicalSiteUrl()}/resources/blog/${slug}`

    const metadata = {
        title,
        description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title,
            description,
        },
        twitter: {
            title,
            description,
        },
    }

    // Match sitemap exclusion when editors hide a post from search engines
    if (blog.seo?.noIndex) {
        metadata.robots = "noindex"
    }

    return metadata
}

export default async function BlogPage({ params }) {
    const { slug } = await params
    const blog = await getBlogBySlug(slug)

    if (!blog) {
        notFound()
    }

    return (

        <div className={styles.blogInner}>

            <JsonLd data={getBlogPageSchema(blog)} />

            <BlogHeader blog={blog} />

            <BlogContent blog={blog} />

            <CtaBannerOne
                theme="primary"
                title="See it on your locations"
                description="A personalized walkthrough with your locations, teams and data."
            />

            <BlogMore blog={blog} />

            <Testimonials theme="primary" />

        </div>

    )
}