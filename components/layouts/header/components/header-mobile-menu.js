"use client"

import { useLenis } from "lenis/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import HeaderAd from "@/components/layouts/header/components/header-ad"
import { getMenuIcon } from "@/components/layouts/header/utils/get-menu-icon"
import styles from "@/styles/components/layouts/header/header-mobile-menu.module.scss"
import { chevronLeft, chevronRightAlt, closeIcon, logo, menuArrowRight } from "@/utils/icons"

const signInHref = "https://app.servefirst.co.uk/user/login"
const demoHref = "/get-a-demo"

export default function HeaderMobileMenu({ isOpen = false, onClose, menuItems = [] }) {

    const pathname = usePathname()
    const lenis = useLenis()
    const rootPanelRef = useRef(null)
    const sectionPanelRef = useRef(null)
    const [activeSectionKey, setActiveSectionKey] = useState(null)

    const getItemKey = (item) => item._key || item.label

    const isActive = (href) => pathname === href

    const hasSubmenu = (item) => item._type === "menuColumnsItem" || item._type === "menuCardsItem"

    const activeSection = menuItems.find((item) => getItemKey(item) === activeSectionKey) || null

    const handleOpenSection = (item) => {
        setActiveSectionKey(getItemKey(item))

        if (sectionPanelRef.current) {
            sectionPanelRef.current.scrollTop = 0
        }
    }

    const handleBack = () => {
        setActiveSectionKey(null)

        if (rootPanelRef.current) {
            rootPanelRef.current.scrollTop = 0
        }
    }

    const handleLinkClick = () => {
        onClose()
        setActiveSectionKey(null)
    }

    useEffect(() => {
        if (!isOpen) {
            setActiveSectionKey(null)
            return
        }

        const html = document.documentElement
        const body = document.body
        const previousHtmlOverflow = html.style.overflow
        const previousBodyOverflow = body.style.overflow

        html.style.overflow = "hidden"
        body.style.overflow = "hidden"
        lenis?.stop()

        if (rootPanelRef.current) {
            rootPanelRef.current.scrollTop = 0
        }

        if (sectionPanelRef.current) {
            sectionPanelRef.current.scrollTop = 0
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose()
            }
        }

        window.addEventListener("keydown", handleKeyDown)

        return () => {
            html.style.overflow = previousHtmlOverflow
            body.style.overflow = previousBodyOverflow
            lenis?.start()
            window.removeEventListener("keydown", handleKeyDown)
        }
    }, [isOpen, onClose, lenis])

    return (

        <>

            <nav
                className={`hidden-xxl ${styles.mobileMenu}`}
                data-toggled={isOpen}
                data-view={activeSection ? "section" : "root"}
                data-name="mobileMenu"
                data-lenis-prevent
                aria-hidden={!isOpen}
                inert={!isOpen ? true : undefined}
            >

                <div className={styles.mobileMenuHeader}>

                    {activeSection ? (

                        <button
                            type="button"
                            className={styles.mobileMenuBack}
                            onClick={handleBack}
                            aria-label="Back to main menu"
                        >

                            <span className={styles.mobileMenuBackIcon} dangerouslySetInnerHTML={{ __html: chevronLeft }} />

                            <span className={styles.mobileMenuBackLabel}>Back</span>

                        </button>

                    ) : (

                        <Link href="/" className={styles.mobileMenuLogo} aria-label="Home" dangerouslySetInnerHTML={{ __html: logo }} />

                    )}

                    <button
                        type="button"
                        className={`${styles.mobileMenuToggle} ${styles.mobileMenuClose}`}
                        onClick={onClose}
                        aria-label="Close menu"
                        dangerouslySetInnerHTML={{ __html: closeIcon }}
                    />

                </div>

                <div className={styles.mobileMenuPanels}>

                    <div
                        ref={rootPanelRef}
                        className={styles.mobileMenuPanel}
                        data-panel="root"
                        data-lenis-prevent
                        aria-hidden={!!activeSection}
                        inert={activeSection ? true : undefined}
                    >

                        <div className={styles.mobileMenuItems}>

                            {menuItems.map((item) => {

                                const itemKey = getItemKey(item)
                                const topIcon = getMenuIcon(item.icon)
                                const itemHasSubmenu = hasSubmenu(item)

                                return (

                                    <div
                                        key={itemKey}
                                        className={styles.mobileMenuItem}
                                        data-menu-item={item.label.toLowerCase().replaceAll(" ", "-")}
                                        data-active={isActive(item.href)}
                                    >

                                        {itemHasSubmenu ? (

                                            <button
                                                type="button"
                                                className={styles.mobileMenuItemToggle}
                                                onClick={() => handleOpenSection(item)}
                                                aria-haspopup="true"
                                            >

                                                <span className={styles.menuItemLabel}>{item.label}</span>

                                                <span className={styles.mobileMenuItemIcon} dangerouslySetInnerHTML={{ __html: chevronRightAlt }} />

                                            </button>

                                        ) : (

                                            <Link href={item.href || "#"} className={styles.mobileMenuItemLink} onClick={handleLinkClick}>

                                                <span className={styles.menuItemLabel}>{item.label}</span>

                                                {topIcon && (

                                                    <span className={styles.mobileMenuItemIcon} dangerouslySetInnerHTML={{ __html: topIcon }} />

                                                )}

                                            </Link>

                                        )}

                                    </div>

                                )

                            })}

                        </div>

                        <div className={styles.mobileMenuFooter}>

                            <Link
                                href={signInHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.mobileMenuSignIn}
                                onClick={handleLinkClick}
                            >

                                Sign in

                            </Link>

                            <Link href={demoHref} className={styles.mobileMenuDemo} onClick={handleLinkClick}>

                                <span>Request a demo</span>

                                <span className={styles.mobileMenuDemoIcon} dangerouslySetInnerHTML={{ __html: chevronRightAlt }} />

                            </Link>

                        </div>

                    </div>

                    <div
                        ref={sectionPanelRef}
                        className={styles.mobileMenuPanel}
                        data-panel="section"
                        data-lenis-prevent
                        aria-hidden={!activeSection}
                        inert={!activeSection ? true : undefined}
                    >

                        {activeSection && (

                            <>

                                <div className={styles.mobileSectionHeader}>

                                    <div className={styles.mobileSectionTitle}>{activeSection.label}</div>

                                </div>

                                <div className={styles.mobileSectionContent}>

                                    {activeSection._type === "menuColumnsItem" && (

                                        <div className={styles.mobileSectionGroups}>

                                            {activeSection.groups?.map((group) => (

                                                <div key={group._key || group.title} className={styles.mobileSectionGroup}>

                                                    <div className={styles.mobileSectionGroupTitle}>{group.title}</div>

                                                    <div className={styles.mobileSectionLinks}>

                                                        {group.links?.map((link) => (

                                                            <Link
                                                                key={link._key || link.label}
                                                                href={link.href || "#"}
                                                                className={styles.mobileSectionLink}
                                                                onClick={handleLinkClick}
                                                            >

                                                                <span className={styles.mobileSectionLinkText}>{link.label}</span>

                                                                <span className={styles.mobileSectionLinkIcon} dangerouslySetInnerHTML={{ __html: menuArrowRight }} />

                                                            </Link>

                                                        ))}

                                                    </div>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                    {activeSection._type === "menuCardsItem" && (

                                        <div className={styles.mobileSectionCards}>

                                            {activeSection.cards?.map((card) => {

                                                const cardIcon = getMenuIcon(card.icon)

                                                return (

                                                    <Link
                                                        key={card._key || card.label}
                                                        href={card.href || "#"}
                                                        className={styles.mobileSectionCard}
                                                        onClick={handleLinkClick}
                                                    >

                                                        <div className={styles.mobileSectionCardHeader}>

                                                            {cardIcon && (

                                                                <span className={styles.mobileSectionCardIcon} dangerouslySetInnerHTML={{ __html: cardIcon }} />

                                                            )}

                                                            <span className={styles.mobileSectionCardTitle}>{card.label}</span>

                                                        </div>

                                                        <div className={styles.mobileSectionCardBody}>

                                                            {card.description && (

                                                                <p className={styles.mobileSectionCardDescription}>{card.description}</p>

                                                            )}

                                                            <span className={styles.mobileSectionCardArrow} dangerouslySetInnerHTML={{ __html: menuArrowRight }} />

                                                        </div>

                                                    </Link>

                                                )

                                            })}

                                        </div>

                                    )}

                                    {activeSection.advert && (

                                        <div className={styles.mobileMenuAd}>

                                            <HeaderAd
                                                ad={activeSection.advert}
                                                onClick={handleLinkClick}
                                                className={styles.mobileMenuAdInner}
                                            />

                                        </div>

                                    )}

                                </div>

                            </>

                        )}

                    </div>

                </div>

            </nav>

            <button
                type="button"
                className={`hidden-xxl ${styles.mobileMenuBackdrop}`}
                onClick={onClose}
                data-toggled={isOpen}
                aria-label="Close menu"
                aria-hidden={!isOpen}
                tabIndex={isOpen ? 0 : -1}
            />

        </>

    )

}
