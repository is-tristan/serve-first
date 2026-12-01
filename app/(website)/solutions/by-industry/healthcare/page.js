// Components
import Banner from "@/components/sections/banner/banner";
import LogoBar from "@/components/sections/logo-bar/logo-bar";
import HowItWorks from "@/components/sections/how-it-works/how-it-works";
import ProductHighlight from "@/components/sections/product-highlight/product-highlight";
import ModuleStats from "@/components/sections/module-stats/module-stats";
import Testimonials from "@/components/sections/testimonials/testimonials";
import ContentGrid from "@/components/sections/content-grid/content-grid";
import ChallengeFrame from "@/components/sections/challenge-frame/challenge-frame";
import FaqFromPath from "@/components/sections/faq/faq-from-path";
import CtaBannerOne from "@/components/sections/cta-banners/cta-banner-1";

// Data
import {
    challengeFrameData,
    howItWorksData,
    productHighlightData,
    moduleStatsData,
    contentGridData
} from "./data";

import { getPageMetadata } from "@/seo/seo-map-data";

export async function generateMetadata() {
    return getPageMetadata("/solutions/by-industry/healthcare");
}

export default function Healthcare() {

    return (

        <>

            <Banner
                eyebrow="Solutions by industry"
                title="Patient experience, proven at every location"
                description="In healthcare, standards and trust are everything. Serve First connects patient feedback with how each location runs, so you can raise care standards and prove them when it matters."
                image="/images/solutions/by-industry/healthcare/healthcare-cover.png"
                imageSizing="contain"
            />

            <LogoBar eyebrow="Trusted by" />

            <ChallengeFrame
                eyebrow="The healthcare challenge"
                title="Care standards you must meet<span class='colorPrimary'>,</span> and prove"
                data={challengeFrameData}
            />

            <HowItWorks
                eyebrow="How it works"
                title="From standard to evidence"
                description="Three connected stages, from check to proof."
                data={howItWorksData}
            />

            <ProductHighlight
                eyebrow="What providers use"
                title="One toolkit for every location"
                description="The functions that raise care standards and prove them, connected so insight turns into action."
                linkText={null}
                data={productHighlightData}
            />

            <ModuleStats
                eyebrow="The difference"
                title="What changes when data drives action"
                description="The outcomes teams see once every signal ends in a tracked fix."
                data={moduleStatsData}
                btnPrimary={null}
            />

            <Testimonials
                theme="primary"
                btnPrimary={null}
            />

            <ContentGrid
                eyebrow="Common challenges"
                title="Challenges we solve here"
                description="The challenges providers bring to Serve First, and where to read more."
                data={contentGridData}
                colCount={4}
            />

            <FaqFromPath
                path="/solutions/by-industry/healthcare"
                eyebrow="Common questions"
                title="Patient experience<span class='colorPrimary'>,</span> answered"
                button={null}
            />

            <CtaBannerOne
                theme="primary"
                title="See care standards you can prove"
                description="Book a personalized demo and we'll show you how Serve First works across your locations, using your data."
            />
        </>

    )

}