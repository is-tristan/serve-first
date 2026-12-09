// Components
import Faq from "@/components/sections/faq/faq";

// Queries
import { getPageFaq } from "@/sanity/lib/queries";

// Loads FAQ items from the matching pageSeo document for this route
export default async function FaqFromPath({
    path,
    ...props
}) {

    const data = await getPageFaq(path);

    if (!data.length) {

        return null;

    }

    return (

        <Faq
            {...props}
            data={data}
        />

    );

}
