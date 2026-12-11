import { author } from "./author"
import { blog } from "./blog"
import { category } from "./category"
import { logo } from "./logo"
import { media } from "./media"
import {
    menuAdvert,
    menuCardItem,
    menuCardsItem,
    menuColumnGroup,
    menuColumnLink,
    menuColumnsItem,
    menuLinkItem,
    navigation,
} from "./navigation"
import { pageSeo } from "./pageSeo"
import { tag } from "./tag"
import { testimonial } from "./testimonial"

export const schema = {
    types: [
        navigation,
        menuAdvert,
        menuLinkItem,
        menuColumnLink,
        menuColumnGroup,
        menuColumnsItem,
        menuCardItem,
        menuCardsItem,
        blog,
        media,
        author,
        category,
        tag,
        testimonial,
        logo,
        pageSeo,
    ],
}
