// Components
import TestimonialsCarousel from "@/components/sections/testimonials/components/testimonial-carousel"
import Button from "@/components/handlers/buttons"

// Styles
import styles from "./styles/testimonials.module.scss"

// Queries
import { getTestimonials } from "@/sanity/lib/queries"

export default async function Testimonials({
    theme = "light",
    btnPrimary = null,
    type = "default"
}) {

    const testimonials = await getTestimonials()

    const testimonialData = (testimonials || []).map((item) => ({
        rating: item.rating,
        name: item.name,
        position: item.position,
        quote: item.quote,
        companyLogo: item.companyLogo?.asset?.url || null,
    }))

    return (

        <section
            className={`row ${styles.testimonials} ${theme === "primary" ? "bgPrimaryAlt" : "bgLightAlt"}`}
            data-theme={theme}
            data-name="testimonials"
        >

            <div className={`container ${btnPrimary ? "noPaddingBottom" : ""}`}>

                {testimonialData.length > 0 && (

                    <TestimonialsCarousel theme={theme} data={testimonialData} type={type} />

                )}

            </div>

            {btnPrimary && (

                <div className={`container centered noPaddingTop`}>

                    <Button text={btnPrimary.text} href={btnPrimary.href} target={btnPrimary.target} className={`primary ${theme === "light" ? "colorPrimary" : undefined}`} />

                </div>

            )}

        </section>

    )

}
