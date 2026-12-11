import { defineArrayMember, defineField, defineType } from "sanity"

import { LinkIcon } from "@sanity/icons/Link"
import { MenuIcon } from "@sanity/icons/Menu"
import { ThLargeIcon } from "@sanity/icons/ThLarge"
import { BlockElementIcon } from "@sanity/icons/BlockElement"
import { ImageIcon } from "@sanity/icons/Image"

import { menuIconOptions } from "./menuIconOptions"

const hrefField = defineField({
    name: "href",
    title: "Link",
    type: "url",
    validation: (rule) => rule.uri({
        allowRelative: true,
        scheme: ["http", "https"],
    }),
})

const iconField = defineField({
    name: "icon",
    type: "string",
    options: {
        list: menuIconOptions,
    },
})

const menuAdvertFields = [
    defineField({
        name: "image",
        type: "image",
        options: {
            hotspot: true,
        },
        fields: [
            defineField({
                name: "alt",
                title: "Alternative Text",
                type: "string",
            }),
        ],
    }),
    defineField({
        name: "title",
        type: "string",
    }),
    defineField({
        name: "description",
        type: "text",
        rows: 3,
    }),
    defineField({
        name: "link",
        title: "Link",
        type: "url",
        validation: (rule) => rule.uri({
            allowRelative: true,
            scheme: ["http", "https"],
        }),
    }),
    defineField({
        name: "linkText",
        title: "Link Text",
        type: "string",
    }),
]

export const menuAdvert = defineType({
    name: "menuAdvert",
    title: "Menu Advert",
    type: "object",
    icon: ImageIcon,
    fields: menuAdvertFields,
})

export const menuLinkItem = defineType({
    name: "menuLinkItem",
    title: "Menu Link",
    type: "object",
    icon: LinkIcon,
    fields: [
        defineField({
            name: "label",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        {
            ...hrefField,
            validation: (rule) => rule.required().uri({
                allowRelative: true,
                scheme: ["http", "https"],
            }),
        },
        iconField,
    ],
    preview: {
        select: {
            title: "label",
            subtitle: "href",
        },
    },
})

export const menuColumnLink = defineType({
    name: "menuColumnLink",
    title: "Column Link",
    type: "object",
    fields: [
        defineField({
            name: "label",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        {
            ...hrefField,
            validation: (rule) => rule.required().uri({
                allowRelative: true,
                scheme: ["http", "https"],
            }),
        },
    ],
    preview: {
        select: {
            title: "label",
            subtitle: "href",
        },
    },
})

export const menuColumnGroup = defineType({
    name: "menuColumnGroup",
    title: "Column Group",
    type: "object",
    fields: [
        defineField({
            name: "title",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "links",
            type: "array",
            of: [defineArrayMember({ type: "menuColumnLink" })],
            validation: (rule) => rule.min(1),
        }),
    ],
    preview: {
        select: {
            title: "title",
            links: "links",
        },
        prepare({ title, links }) {
            return {
                title,
                subtitle: `${links?.length || 0} links`,
            }
        },
    },
})

export const menuCardItem = defineType({
    name: "menuCardItem",
    title: "Menu Card",
    type: "object",
    fields: [
        defineField({
            name: "label",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        {
            ...hrefField,
            validation: (rule) => rule.required().uri({
                allowRelative: true,
                scheme: ["http", "https"],
            }),
        },
        defineField({
            name: "description",
            type: "text",
            rows: 2,
        }),
        iconField,
    ],
    preview: {
        select: {
            title: "label",
            subtitle: "description",
        },
    },
})

export const menuColumnsItem = defineType({
    name: "menuColumnsItem",
    title: "Columns Menu",
    type: "object",
    icon: ThLargeIcon,
    fields: [
        defineField({
            name: "label",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "groups",
            title: "Columns",
            type: "array",
            of: [defineArrayMember({ type: "menuColumnGroup" })],
            validation: (rule) => rule.min(1),
        }),
        defineField({
            name: "advert",
            type: "menuAdvert",
        }),
    ],
    preview: {
        select: {
            title: "label",
            groups: "groups",
        },
        prepare({ title, groups }) {
            return {
                title,
                subtitle: `Columns · ${groups?.length || 0} groups`,
            }
        },
    },
})

export const menuCardsItem = defineType({
    name: "menuCardsItem",
    title: "Cards Menu",
    type: "object",
    icon: BlockElementIcon,
    fields: [
        defineField({
            name: "label",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "cards",
            type: "array",
            of: [defineArrayMember({ type: "menuCardItem" })],
            validation: (rule) => rule.min(1),
        }),
        defineField({
            name: "advert",
            type: "menuAdvert",
        }),
    ],
    preview: {
        select: {
            title: "label",
            cards: "cards",
        },
        prepare({ title, cards }) {
            return {
                title,
                subtitle: `Cards · ${cards?.length || 0} items`,
            }
        },
    },
})

export const navigation = defineType({
    name: "navigation",
    type: "document",
    icon: MenuIcon,
    fields: [
        defineField({
            name: "items",
            title: "Menu Items",
            type: "array",
            of: [
                defineArrayMember({ type: "menuColumnsItem" }),
                defineArrayMember({ type: "menuCardsItem" }),
                defineArrayMember({ type: "menuLinkItem" }),
            ],
            validation: (rule) => rule.min(1),
        }),
    ],
    preview: {
        prepare() {
            return {
                title: "Navigation",
            }
        },
    },
})
