"use client";

// React
import { createContext, useContext } from "react";

// Next
import { usePathname } from "next/navigation";

const PageFaqContext = createContext({});

export default function PageFaqProvider({ faqs = [], children }) {

    const faqMap = Object.fromEntries((faqs || []).map((item) => [item.path, item.faq || []]));

    return (

        <PageFaqContext.Provider value={faqMap}>

            {children}

        </PageFaqContext.Provider>

    );

}

export function usePageFaq() {

    const pathname = usePathname();
    const faqMap = useContext(PageFaqContext);

    return faqMap[pathname] || [];

}
