import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list"

import { DocumentTextIcon } from "@sanity/icons/DocumentText"
import { ImageIcon } from "@sanity/icons/Image"
import { MenuIcon } from "@sanity/icons/Menu"
import { SearchIcon } from "@sanity/icons/Search"
import { StarIcon } from "@sanity/icons/Star"

const structuredTypes = ["navigation", "blog", "media", "author", "category", "tag", "testimonial", "logo", "pageSeo"]

export const structure = (S, context) =>
    S.list()
        .title("Content")
        .items([
            S.listItem()
                .title("Navigation")
                .icon(MenuIcon)
                .child(
                    S.document()
                        .schemaType("navigation")
                        .documentId("navigation")
                        .title("Navigation")
                ),
            S.listItem()
                .title("Posts")
                .icon(DocumentTextIcon)
                .child(
                    S.list()
                        .title("Posts")
                        .items([
                            S.documentTypeListItem("blog").title("Blog Post"),
                            S.documentTypeListItem("media").title("Media Post"),
                            S.documentTypeListItem("author").title("Author"),
                            S.documentTypeListItem("category").title("Category"),
                            S.documentTypeListItem("tag").title("Tag"),
                        ])
                ),
            S.listItem()
                .title("SEO")
                .icon(SearchIcon)
                .child(
                    S.documentTypeList("pageSeo")
                        .title("Page SEO & FAQ")
                ),
            orderableDocumentListDeskItem({
                type: "testimonial",
                title: "Testimonials",
                icon: StarIcon,
                S,
                context,
            }),
            orderableDocumentListDeskItem({
                type: "logo",
                title: "Logos",
                icon: ImageIcon,
                S,
                context,
            }),
            ...S.documentTypeListItems().filter(
                (listItem) => !structuredTypes.includes(listItem.getId())
            ),
        ])
