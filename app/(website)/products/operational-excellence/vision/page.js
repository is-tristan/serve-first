// Components
import VideoSection from "@/components/screens/products/operational-excellence/vision/main/video/video-section";
import ScrollBanner from "@/components/screens/products/operational-excellence/vision/main/scroll-banner/scroll-banner";
import IndustrySection from "@/components/screens/products/operational-excellence/vision/main/industry/industry-section";
import PlatformStory from "@/components/sections/platform-story/platform-story";
import ProblemSolutions from "@/components/screens/products/operational-excellence/vision/main/problem-solutions/problem-solutions";
import FaqFromPath from "@/components/sections/faq/faq-from-path";
import CtaBannerOne from "@/components/sections/cta-banners/cta-banner-1";

// Data
import {
    platformStoryData
} from "./data";

import { getPageMetadata } from "@/seo/seo-map-data";

export async function generateMetadata() {
    return getPageMetadata("/products/operational-excellence/vision");
}

export default function VisionPage() {

    return (

        <div style={{ backgroundColor: "var(--dark)" }}>

            <VideoSection />

            <ScrollBanner />

            <IndustrySection />

            <PlatformStory
                itemClass={"visionPlatformStory"}
                theme="dark"
                eyebrow="Why VISION, not just another camera platform"
                title="Intelligent video analytics, built on the standards you already run"
                titleAlignment="center"
                eyebrowColor="colorSecondary"
                textColor="colorLight"
                description={null}
                btn={
                    {
                        text: "See how it works",
                        href: "/get-a-demo",
                    }
                }
                data={platformStoryData}
            />

            <ProblemSolutions />

            <FaqFromPath
                path="/products/operational-excellence/vision"
                theme="dark"
                eyebrow="Intelligent video analytics, answered"
                eyebrowColor="colorSecondary"
                title="Common questions about VISION"
                button={null}
            />

            <CtaBannerOne
                name="visionCtaBanner"
                theme="dark"
                eyebrow="See it on your own floor"
                eyebrowColor="colorSecondary"
                title="See VISION read your standards, live"
                description="See it read a live standard on a real store feed. In closed beta now."
                buttonSecondary={null}
            />

        </div>

    );

}