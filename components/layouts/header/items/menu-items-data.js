export const menuItemsData = [
    {
        _key: "how-it-works",
        _type: "menuCardsItem",
        label: "How it works",
        cards: [
            {
                _key: "capture",
                label: "Capture",
                href: "/how-it-works/capture",
                description: "Collect feedback, audits and reviews from every location and channel.",
                icon: "capture",
            },
            {
                _key: "analyse",
                label: "Analyse",
                href: "/how-it-works/analyze",
                description: "Turn your data into clear insight with AI-powered reporting and benchmarks.",
                icon: "analyse",
            },
            {
                _key: "action",
                label: "Action",
                href: "/how-it-works/action",
                description: "Assign tasks and close the loop so improvements actually happen.",
                icon: "action",
            },
        ],
    },
    {
        _key: "solutions",
        _type: "menuColumnsItem",
        label: "Solutions",
        groups: [
            {
                _key: "by-role",
                title: "By Role",
                links: [
                    { _key: "cx-leaders", label: "CX Leaders", href: "/solutions/by-role/cx-leaders" },
                    { _key: "operations-directors", label: "Operations Directors", href: "/solutions/by-role/operations-directors" },
                    { _key: "compliance-manager", label: "Compliance Manager", href: "/solutions/by-role/compliance-managers" },
                ],
            },
            {
                _key: "by-industry",
                title: "By Industry",
                links: [
                    { _key: "retail", label: "Retail", href: "/solutions/by-industry/retail" },
                    { _key: "leisure", label: "Leisure and Hospitality", href: "/solutions/by-industry/leisure-and-hospitality" },
                    { _key: "healthcare", label: "Healthcare", href: "/solutions/by-industry/healthcare" },
                    { _key: "restaurants", label: "Restaurants", href: "/solutions/by-industry/restaurants" },
                    { _key: "facilities", label: "Facilities Management", href: "/solutions/by-industry/facilities-management" },
                    { _key: "venues", label: "Venues and Events", href: "/solutions/by-industry/venues-and-events" },
                ],
            },
            {
                _key: "by-challenge",
                title: "By Challenge",
                links: [
                    { _key: "inconsistent", label: "Inconsistent standards across locations", href: "/solutions/by-challenge/inconsistent-standards" },
                    { _key: "siloed", label: "Too many tools, too many siloed data sources", href: "/solutions/by-challenge/siloed-tools-and-data" },
                    { _key: "prove", label: "Struggling to prove what's improving", href: "/solutions/by-challenge/prove-improvement" },
                    { _key: "data-action", label: "Data that never leads to action", href: "/solutions/by-challenge/data-to-action" },
                ],
            },
        ],
    },
    {
        _key: "products",
        _type: "menuColumnsItem",
        label: "Products",
        groups: [
            {
                _key: "customer-experience",
                title: "Customer Experience",
                links: [
                    { _key: "feedback-terminals", label: "Feedback Terminals", href: "/products/customer-experience/feedback-terminals" },
                    { _key: "survey", label: "Survey", href: "/products/customer-experience/survey" },
                    { _key: "mystery-shopping", label: "Mystery Shopping", href: "/products/customer-experience/mystery-shopping" },
                    { _key: "client-connect", label: "Client Connect", href: "/products/customer-experience/client-connect" },
                ],
            },
            {
                _key: "marketing-intelligence",
                title: "Marketing Intelligence",
                links: [
                    { _key: "competitive-benchmarking", label: "Competitive Benchmarking", href: "/products/market-intelligence/competitive-benchmarking" },
                    { _key: "review-monitoring", label: "Review Monitoring", href: "/products/market-intelligence/review-monitoring" },
                ],
            },
            {
                _key: "operational-excellence",
                title: "Operational Excellence",
                links: [
                    { _key: "audits", label: "Audits", href: "/products/operational-excellence/audits" },
                    { _key: "task-management", label: "Task Management", href: "/products/operational-excellence/task-management" },
                    { _key: "helpdesk", label: "Helpdesk", href: "/products/operational-excellence/helpdesk" },
                    { _key: "knowledge-base", label: "Knowledge Base", href: "/products/operational-excellence/knowledge-base" },
                    { _key: "martyns-law", label: "Martyn's Law Compliance", href: "/products/operational-excellence/martyns-law" },
                ],
            },
        ],
    },
    {
        _key: "company",
        _type: "menuCardsItem",
        label: "Company",
        cards: [
            {
                _key: "about-us",
                label: "About us",
                href: "/company/about",
                description: "Our story, our team and why we put service first.",
                icon: "aboutUs",
            },
            {
                _key: "contact-us",
                label: "Contact us",
                href: "/company/contact-us",
                description: "Talk to our UK or US team about sales, support or partnerships.",
                icon: "contactUs",
            },
        ],
    },
    {
        _key: "resources",
        _type: "menuCardsItem",
        label: "Resources",
        cards: [
            {
                _key: "blog",
                label: "Blog",
                href: "/resources/blog",
                description: "Ideas, guides and insight on customer and operational excellence.",
                icon: "blog",
            },
            {
                _key: "media",
                label: "Media",
                href: "/resources/media",
                description: "Press coverage, announcements and Serve First in the news.",
                icon: "media",
            },
        ],
    },
    {
        _key: "meet-eva",
        _type: "menuLinkItem",
        label: "Meet EVA",
        href: "/eva",
        icon: "ai",
    },
    {
        _key: "vision",
        _type: "menuLinkItem",
        label: "Vision",
        href: "/products/operational-excellence/vision",
    },
]

export function resolveMenuItems(navigation) {
    if (navigation?.items?.length) {
        return navigation.items
    }

    return menuItemsData
}
