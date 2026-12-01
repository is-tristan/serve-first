import {
    aiIcon,
    clipBoardCheckIcon,
    messageAlertSquareIcon,
    userRightIcon,
    messageSmileSquareIcon,
} from "@/utils/icons";

export const featureListData = [
    {
        eyebrow: "Ask in plain language",
        title: "Answers from your data",
        description: "Ask the way you would ask a colleague. EVA reads NPS, locations, surveys, users and activity across your whole business, and answers with the numbers.",
        image: "/images/eva/eva-plain.png",
        imageWidth: 576,
        imageHeight: 576,
        list: [
            {
                text: "NPS and CSAT",
            },
            {
                text: "Locations and regions",
            },
            {
                text: "Surveys and activity",
            },
            {
                text: "Users and permissions",
            },
        ],
        button: {
            text: "Show me",
            href: "/get-a-demo",
            target: "_self",
        }
    },
    {
        eyebrow: "From your procedures",
        title: "Answers from your Knowledge Base",
        description: "Ask how something should be done. EVA draws from the procedures you have uploaded and shows the source documents behind the answer.",
        image: "/images/eva/eva-procedures.png",
        imageWidth: 768,
        imageHeight: 768,
        list: [
            {
                text: "Policies and SOPs",
            },
            {
                text: "Grounded in your docs",
            },
            {
                text: "Sources shown",
            },
            {
                text: "Answers you can trust",
            },
        ],
        button: {
            text: "Show me",
            href: "/get-a-demo",
            target: "_self",
        }
    },
    {
        eyebrow: "More than answers",
        title: "A plan shaped by your role",
        description: "EVA pulls its findings into the next actions that matter to your role, so you leave with a plan, not just a number.",
        image: "/images/eva/eva-answers.png",
        imageWidth: 600,
        imageHeight: 600,
        list: [
            {
                text: "Shaped by role",
            },
            {
                text: "The next actions",
            },
            {
                text: "Across every location",
            },
            {
                text: "Built to do more over time",
            },
        ],
        button: {
            text: "Show me",
            href: "/get-a-demo",
            target: "_self",
        }
    }
]
export const howItWorksData = [
    {
        number: "01",
        title: "Ask",
        description: "Type your question in plain language, with the company, region and dates you are viewing already in context.",
        image: "/images/eva/eva-ask.png",
        imageWidth: 500,
        imageHeight: 500,
        button: null
    },
    {
        number: "02",
        title: "Understand",
        description: "EVA works out what you are asking, then reads the right source: your live data, your Knowledge Base, or both.",
        image: "/images/eva/eva-understand.png",
        imageWidth: 500,
        imageHeight: 500,
        button: null
    },
    {
        number: "03",
        title: "Answer",
        description: "EVA replies in plain English, with the numbers and the source documents behind the answer, in seconds.",
        image: "/images/eva/eva-answer.png",
        imageWidth: 500,
        imageHeight: 500,
        button: null
    },
]

