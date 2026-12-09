// Components
import Eyebrow from "@/components/decoration/eyebrow";
import Text from "@/components/content/text";
import Button from "@/components/handlers/buttons";
import FormCol from "@/components/screens/lp/lp-banner/components/form-col";
import Checklist from "@/components/screens/lp/lp-banner/components/checklist";
import LineDecoration from "@/components/decoration/line-decoration";

// Styles
import styles from "@/components/sections/banner/styles/banner.module.scss";
import lpStyles from "@/styles/components/screens/lp/lp.module.scss";

export default function LpBanner({
    eyebrow = "- LP Banner Component",
    title = "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    description = "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus.</p>",
    checkList = [],
    bannerType = "lp",
    hasButtons = true,
    hasFullStop = true,
    hasBackgroundDecoration = true,
    formBtnText = "Request my demo",
    hasDemoLink = false,
    formSmallText,
    formType = "landing",
    formName,
    utmMedium,
    buttonPrimary = {
        text: "Request a demo",
        href: "/get-a-demo",
    },
    buttonSecondary = {
        text: "Talk to us",
        href: "/company/contact-us",
    },
}) {

    return (

        <section
            id="banner"
            className={`row bgLightAlt ${styles.banner} ${lpStyles.lpBanner} ${styles.className}`}
            data-background-decoration={hasBackgroundDecoration ? "true" : "false"}
            data-banner-type={bannerType}
            data-name="banner"
        >

            <div className={`container dualCols ${styles.bannerContainer} ${lpStyles.lpBannerContainer}`}>

                <div className={`contentCol ${styles.contentCol}`}>

                    <div className="content">

                        {eyebrow && (<Eyebrow text={eyebrow} hasDash={true} />)}

                        <Text
                            hasFullStop={hasFullStop}
                            headingClass={`pageTitle`}
                            titleTag="h1"
                            title={title}
                            description={description}
                            descriptionClass={`fw400`}
                        />

                        {checkList.length > 0 && (

                            <Checklist checkList={checkList} />

                        )}

                        {hasButtons && (

                            <div className={`buttons ${styles.bannerButtons}`}>

                                {buttonPrimary.text && (

                                    <Button
                                        text={buttonPrimary.text}
                                        href={buttonPrimary.href}
                                        className="primary"
                                    />

                                )}

                                {buttonSecondary.text && (

                                    <Button
                                        text={buttonSecondary.text}
                                        href={buttonSecondary.href}
                                        className="textLink fw500 colorPrimary"
                                        delay={1}
                                    />

                                )}


                            </div>

                        )}

                    </div>

                </div>

                <FormCol formBtnText={formBtnText} formSmallText={formSmallText} formType={formType} formName={formName} hasDemoLink={hasDemoLink} utmMedium={utmMedium} />

            </div>

            {hasBackgroundDecoration && (

                <>

                    <div className={`${styles.backgroundDecoration} ${styles.bdTr}`}>

                        <LineDecoration variant="bannerTopRight" className={styles.backgroundDecorationSvg} />

                    </div>

                    <div className={`${styles.backgroundDecoration} ${styles.bdBl}`}>

                        <LineDecoration variant="bannerBottomLeft" className={styles.backgroundDecorationSvg} />

                    </div>

                </>

            )}

        </section>

    );

}