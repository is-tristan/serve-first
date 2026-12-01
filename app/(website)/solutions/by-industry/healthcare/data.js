import {
    fileCheckIcon,
    clipBoardCheckIcon,
    usersIcon,
    aiIcon,
    checkCircleBrokenIcon
} from "@/utils/icons";

export const challengeFrameData = [
    {
        eyebrow: "01 | Patient feedback",
        title: "Patient feedback and compliance checks live apart, so proving standards takes effort.",
        description: "Serve First brings patient feedback and quality audits into one operating picture, so sentiment and compliance sit together rather than in separate tools.",
        tags: []
    },
    {
        eyebrow: "02 | Quality audits",
        title: "When evidence is needed, assembling it across locations is slow and stressful.",
        description: "Audits capture timestamped records and sign-offs as the work is done, so a complete audit trail is ready on request for any location and date.",
        tags: []
    },
    {
        eyebrow: "03 | Proof of completion",
        title: "A finding is logged, but nothing guarantees the action is closed.",
        description: "Every failed check raises a corrective action routed to an owner and tracked to proof of completion, so standards are met, not just noted.",
        tags: []
    }
]

export const howItWorksData = [
    {
        number: "01",
        title: "Capture",
        description: "Quality and compliance audits run at every location, with patient feedback captured alongside, recorded with timestamps and sign-offs.",
        image: "/images/solutions/by-industry/healthcare/healthcare-capture.png",
        button: {
            text: "Explore capture",
            href: "/how-it-works/capture",
        }
    },
    {
        number: "02",
        title: "Analyze",
        description: "Every location is scored and compared, with EVA flagging where standards or sentiment are slipping and why.",
        image: "/images/solutions/by-industry/healthcare/healthcare-analyse.png",
        button: {
            text: "See the analysis",
            href: "/how-it-works/analyze",
        }
    },
    {
        number: "03",
        title: "Action",
        description: "Failed checks raise corrective actions routed to an owner and tracked to proof of completion, ready to show on request.",
        image: "/images/solutions/by-industry/healthcare/healthcare-action.png",
        button: {
            text: "Drive it to done",
            href: "/how-it-works/action",
        }
    },
]

export const productHighlightData = [
    {
        icon: fileCheckIcon,
        eyebrow: "Audits",
        title: "Run quality and compliance checks.",
        linkText: "Explore",
        link: "/products/operational-excellence/audits",
    },
    {
        icon: clipBoardCheckIcon,
        eyebrow: "Survey",
        title: "Capture patient feedback by location.",
        linkText: "Explore",
        link: "/products/customer-experience/survey",
    },
    {
        icon: checkCircleBrokenIcon,
        eyebrow: "Task management",
        title: "Route every action to an owner, to done.",
        linkText: "Explore",
        link: "/products/operational-excellence/task-management",
    },
    {
        icon: usersIcon,
        eyebrow: "Knowledge Base",
        title: "Keep procedures in one place teams find.",
        linkText: "Explore",
        link: "/products/operational-excellence/knowledge-base",
    },
    {
        icon: aiIcon,
        eyebrow: "EVA",
        title: "Ask how locations are doing, get next actions.",
        linkText: "Meet EVA",
        link: "/eva",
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

export const contentGridData = [
    {
        title: "Inconsistent standards",
        description: "Hold every location to the same standard.",
        image: "/images/solutions/by-industry/retail/Inconsistent_standards_across_locations_icon.svg",
        button: {
            text: "Explore",
            href: "/solutions/by-challenge/inconsistent-standards",
        }
    },
    {
        title: "Siloed tools and data",
        description: "Bring every signal into one picture.",
        image: "/images/solutions/by-industry/retail/Too_many_tools_and_siloed_data_icon.svg",
        button: {
            text: "Explore",
            href: "/solutions/by-challenge/siloed-tools-and-data",
        }
    },
    {
        title: "Prove improvement",
        description: "Show the difference with evidence.",
        image: "/images/solutions/by-industry/retail/Struggling_to_prove_improvement_icon.svg",
        button: {
            text: "Explore",
            href: "/solutions/by-challenge/prove-improvement",
        }
    },
    {
        title: "Turn data into action",
        description: "Turn each finding into a routed, tracked corrective action.",
        image: "/images/solutions/by-industry/retail/data_that_never_leads_to_action_icon.svg",
        button: {
            text: "Explore",
            href: "/solutions/by-challenge/data-to-action",
        }
    },
]
