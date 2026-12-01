import {
    checkCircleBrokenIcon,
    clipBoardCheckIcon,
    fileCheckIcon,
    usersIcon,
    usersCheckIcon,
    usersUpIcon,
    shoppingBagSimpleIcon
} from "@/utils/icons";

export const challengeFrameData = [
    {
        eyebrow: "01 | Standards drift",
        title: "One standard leaves headquarters and changes a little at every location.",
        // description: "Serve First runs the same digital Audits at every location, scored the same way, so the standard is checked side by side and drift shows up immediately.",
        tags: [
            {
                tag: "Store audits",
            },
        ]
    },
    {
        eyebrow: "02 | Ratings change",
        title: "You can't see which locations are slipping until customers feel it.",
        // description: "Every location is scored and compared in one operating picture, with EVA flagging the locations that are slipping and the standard behind the slip.",
        tags: [
            {
                tag: "Routed tasks",
            },
        ]
    },
    {
        eyebrow: "03 | Inconsistent standards",
        title: "Issues get raised on a visit, then quietly slip back within weeks.",
        // description: "Every failed check raises a corrective task routed to an owner and tracked to proof of completion, so the fix holds and you can show it did.",
        tags: [
            {
                tag: "Proof of completion",
            },
        ]
    }
]

export const roleContextData = [
    {
        icon: usersIcon,
        title: "Operations directors",
        description: "See which locations meet the standard and which are slipping, with the gap already routed as a task.",
        button: {
            text: "For ops directors",
            href: "/solutions/by-role/operations-directors",
        }
    },
    {
        icon: usersUpIcon,
        title: "CX leaders",
        description: "See how standards at each location show up in customer sentiment, and where to focus next.",
        button: {
            text: "For CX leaders",
            href: "/solutions/by-role/cx-leaders",
        }
    },
    {
        icon: usersCheckIcon,
        title: "Compliance managers",
        description: "See checks completed and documented at every location, with audit trails ready on request.",
        button: {
            text: "For compliance managers",
            href: "/solutions/by-role/compliance-managers",
        }
    }
]

export const howItWorksData = [
    {
        number: "01",
        title: "Capture",
        description: "Teams run digital audits and CSAT checks against your standards at every location, recording scores and evidence as they go.",
        image: "/images/solutions/by-challenge/inconsistent-standards/inconsistent-standards-capture.png",
        imageWidth: 768,
        imageHeight: 768,
        button: {
            text: "Explore",
            href: "/how-it-works/capture",
        }
    },
    {
        number: "02",
        title: "Analyze",
        description: "Every location is scored and compared side by side, with EVA flagging which ones are slipping and the cause behind it.",
        image: "/images/solutions/by-challenge/inconsistent-standards/inconsistent-standards-analyse.png",
        imageWidth: 768,
        imageHeight: 768,
        button: {
            text: "Explore",
            href: "/how-it-works/analyze",
        }
    },
    {
        number: "03",
        title: "Action",
        description: "Failed checks raise tasks routed to the right owner and tracked to done, so the gap closes and the standard holds.",
        image: "/images/solutions/by-challenge/inconsistent-standards/inconsistent-standards-action.png",
        imageWidth: 768,
        imageHeight: 768,
        button: {
            text: "Explore",
            href: "/how-it-works/action",
        }
    },
]

export const productHighlightData = [
    {
        icon: fileCheckIcon,
        eyebrow: "Audits",
        title: "Score every location against your standards.",
        linkText: "Explore",
        link: "/products/operational-excellence/audits",
    },
    {
        icon: checkCircleBrokenIcon,
        eyebrow: "Task management",
        title: "Route every gap to an owner, to done.",
        linkText: "Explore",
        link: "/products/operational-excellence/task-management",
    },
    {
        icon: clipBoardCheckIcon,
        eyebrow: "Survey",
        title: "Measure CSAT and sentiment by location.",
        linkText: "Explore",
        link: "/products/customer-experience/survey",
    },
    {
        icon: shoppingBagSimpleIcon,
        eyebrow: "Mystery shopping",
        title: "See your locations the way your customers do.",
        linkText: "Explore",
        link: "/products/customer-experience/mystery-shopping",
    },
    {
        icon: usersIcon,
        eyebrow: "Knowledge Base",
        title: "Keep the standard where teams can find it.",
        linkText: "Explore",
        link: "/products/operational-excellence/knowledge-base",
    },
]

export const moduleStatsData = [
    {
        numberPrefix: "",
        startNumber: "0",
        endNumber: "3",
        numberSuffix: "x",
        description: "Faster issue resolution",
    },
    {
        numberPrefix: "",
        startNumber: "0",
        endNumber: "197",
        numberSuffix: "%",
        description: "Net revenue retention",
    },
    {
        numberPrefix: "",
        startNumber: "0",
        endNumber: "143",
        numberSuffix: "%",
        description: "ARR growth",
    },
    {
        numberPrefix: "",
        startNumber: "0",
        endNumber: "91",
        numberSuffix: "%",
        description: "Survey response rate",
    }
]

