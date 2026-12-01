"use client"

import { usePathname } from "next/navigation"

import JsonLd from "@/seo/json-ld"

import { usePageFaq } from "@/components/content/page-faq-provider"

import {
    getOrganizationSchema,
    getSoftwareApplicationSchema,
    getPageSchema,
    buildFaqPageSchema,
} from "@/seo/schema-data"

export default function PageSchema() {

    const pathname = usePathname()
    const faqItems = usePageFaq()

    const schemas = [getOrganizationSchema()]

    if (pathname === "/") {

        schemas.push(getSoftwareApplicationSchema())

    }

    schemas.push(...getPageSchema(pathname))

    schemas.push(buildFaqPageSchema(faqItems))

    return (

        <JsonLd data={schemas} />

    )

}
