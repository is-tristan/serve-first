import { defineArrayMember, defineField, defineType } from "sanity"

import { HelpCircleIcon } from "@sanity/icons/HelpCircle"
import { SearchIcon } from "@sanity/icons/Search"

import { apiVersion } from "../env"

export const pageSeo = defineType({
    name: "pageSeo",
    title: "Page SEO",
    type: "document",
    icon: SearchIcon,
    fields: [
        defineField({
            name: "path",
            title: "Path",
            type: "string",
            description: "Site path, for example / or /eva",
            validation: (rule) => rule.required().custom(async (value, context) => {
                if (!value) {
                    return true
                }

                if (!value.startsWith("/")) {
                    return "Path must start with /"
                }

                const client = context.getClient({ apiVersion })
                const publishedId = context.document?._id?.replace(/^drafts\./, "")
                const existing = await client.fetch(
                    `count(*[_type == "pageSeo" && path == $path && !(_id in [$id, $draftId])])`,
                    {
                        path: value,
                        id: publishedId,
                        draftId: `drafts.${publishedId}`,
                    }
                )

                if (existing > 0) {
                    return "A page with this path already exists"
                }

                return true
            }),
        }),
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (rule) => rule.required().max(70).warning("Keep under 70 characters"),
        }),
        defineField({
            name: "h1",
            title: "H1",
            type: "string",
            description: "The page's main heading for search engines. Shown above the hero slogan, which stays as the styled headline. Leave empty to use the slogan as the H1.",
            validation: (rule) => rule.max(70).warning("Keep under 70 characters"),
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 3,
            validation: (rule) => rule.max(160).warning("Keep under 160 characters"),
        }),
        defineField({
            name: "keywords",
            title: "Keywords",
            type: "array",
            hidden: true,
            of: [{ type: "string" }],
            options: {
                layout: "tags",
            },
        }),
        // Hides the page from search engines and the auto-generated sitemap
        defineField({
            name: "noIndex",
            title: "Hide from search engines",
            type: "boolean",
            description: "Removes this page from the sitemap and tells search engines not to index it.",
            initialValue: false,
        }),
        // Manual date for sitemap lastmod — not Sanity _updatedAt (FAQ edits would otherwise re-stamp every route)
        defineField({
            name: "lastUpdated",
            title: "Last Updated",
            type: "datetime",
            description: "Set when the page content meaningfully changes. Used for sitemap lastmod. Leave blank to omit a lastmod from this document. FAQ-only edits should not update this.",
        }),
        // Per-route FAQ used by the on-page accordion and FAQPage JSON-LD
        defineField({
            name: "faq",
            title: "FAQ",
            type: "array",
            description: "Leave empty on routes without an FAQ section. When present, these power the page FAQ and FAQPage schema.",
            of: [
                defineArrayMember({
                    type: "object",
                    name: "faqItem",
                    title: "FAQ item",
                    icon: HelpCircleIcon,
                    fields: [
                        defineField({
                            name: "question",
                            type: "string",
                            validation: (rule) => rule.required(),
                        }),
                        defineField({
                            name: "answer",
                            type: "text",
                            rows: 4,
                            validation: (rule) => rule.required(),
                        }),
                    ],
                    preview: {
                        select: {
                            title: "question",
                            subtitle: "answer",
                        },
                    },
                }),
            ],
        }),
    ],
    preview: {
        select: {
            title: "path",
            subtitle: "title",
        },
    },
})
