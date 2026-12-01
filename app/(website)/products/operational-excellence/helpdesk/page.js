// React
import {
    Suspense } from "react";

// Components
import Banner from "@/components/sections/banner/banner";
import FeatureList from "@/components/sections/feature-list/feature-list";
import HowItWorks from "@/components/sections/how-it-works/how-it-works";
import RoleContext from "@/components/sections/role-context/role-context";
import ChallengeFrame from "@/components/sections/challenge-frame/challenge-frame";
import EvaSpotlight from "@/components/sections/eva-spotlight/eva-spotlight";
import ProductHighlight from "@/components/sections/product-highlight/product-highlight";
import ContentGrid from "@/components/sections/content-grid/content-grid";
import BlogGrid from "@/components/dynamic-sections/blog-grid";
import Testimonials from "@/components/sections/testimonials/testimonials";
import FaqFromPath from "@/components/sections/faq/faq-from-path";
import CtaBannerOne from "@/components/sections/cta-banners/cta-banner-1";
import IsLoading from "@/components/handlers/is-loading";

// Data
import {
    howItWorksData,
    featureListData,
    roleContextData,
    challengeFrameData,
    productHighlightData,
    contentGridData,
    contentGridData2
} from "./data";

import { getPageMetadata } from "@/seo/seo-map-data";

export async function generateMetadata() {
    return getPageMetadata("/products/operational-excellence/helpdesk");
}

export default async function HelpDesk() {

    return (

        <>

            <Banner
                eyebrow="Operational excellence"
                title="Every issue, tracked to resolved"
                description="Serve First Helpdesk turns feedback, ratings and messages into trackable tickets in one inbox, so nothing falls through the cracks and every reply is logged."
                image="/images/products/operational-excellence/helpdesk/helpdesk-cover.png"
                imageSizing="contain"
                buttonPrimary={{
                    text: "See it in action",
                    href: "/get-a-demo",
                }}
                buttonSecondary={{
                    text: null
                }}
            />

            <FeatureList
                data={featureListData}
            />

            <RoleContext
                eyebrow="Helpdesk capabilities"
                title="Turn every issue into a fix"
                description="Bring feedback, ratings, failed audits and messages into one inbox, reply in the same place, and track each ticket through to resolved."
                data={roleContextData}
                btnPrimary={{
                    text: "Request a demo",
                    href: "/get-a-demo",
                }}
            />

            <HowItWorks
                eyebrow="How a ticket works"
                title="From inbound issue to a closed loop"
                description={null}
                data={howItWorksData}
            />

            <ChallengeFrame
                eyebrow="Common challenges"
                title="Issues raised<span class='colorPrimary'>,</span> then lost in a shared inbox"
                data={challengeFrameData}
            />

            <EvaSpotlight
                eyebrow={null}
                title={null}
                description={null}
                item={{
                    "eyebrow": "EVA",
                    "title": "Ask what your tickets are really telling you",
                    "description": "Ask EVA about ticket volumes, resolution times and themes, and get a clear answer without building a report.",
                    "image": "/images/products/operational-excellence/helpdesk/helpdesk-eva.png",
                    "imageWidth": 768,
                    "imageHeight": 768,
                    "imageSizing": "contain",
                    "button": {
                        "text": "Meet EVA",
                        "href": "/eva",
                    }
                }}
            />

            <ProductHighlight
                eyebrow="More from Serve First"
                title="More of the platform your teams can use"
                description="The functions CX leaders rely on most, connected so insight turns into action."
                linkText={null}
                colCount={4}
                data={productHighlightData}
            />

            <ContentGrid
                eyebrow="By industry"
                title="See it in your sector"
                button={null}
                colCount={3}
                data={contentGridData}
            />

            <ContentGrid
                eyebrow="By challenge"
                title="Solve the problem you came here with"
                button={null}
                data={contentGridData2}
            />

            <Suspense fallback={<IsLoading />}>

                <BlogGrid path="/products/operational-excellence/helpdesk" />

            </Suspense>

            <Testimonials
                theme="primary"
                btnPrimary={null}
            />

            <FaqFromPath
                path="/products/operational-excellence/helpdesk"
                eyebrow="Common questions"
                title="Helpdesk<span class='colorPrimary'>,</span> your questions answered"
                button={null}
            />

            <CtaBannerOne
                theme="primary"
                title="See what Serve First can do for resolution"
                description="Book a personalized demo and we'll show you how Helpdesk handles issues across your locations and teams."
            />

        </>

    )

}