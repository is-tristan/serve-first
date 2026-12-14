"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import HeaderAd from "@/components/layouts/header/components/header-ad";
import { getMenuIcon } from "@/components/layouts/header/utils/get-menu-icon";
import styles from "@/styles/components/layouts/header/header-desktop-menu.module.scss";
import { chevronDown, menuArrowRight } from "@/utils/icons";

export default function HeaderMenu({ menuItems = [] }) {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const isActive = (href) => pathname === href;

  const isSubmenuOpen = (key) => openSubmenu === key;

  const getItemKey = (item) => item._key || item.label;

  const handleSubmenuOpen = (item) => {
    if (item._type === "menuLinkItem") {
      return;
    }

    setOpenSubmenu(getItemKey(item));
  };

  const handleSubmenuClose = () => {
    setOpenSubmenu(null);
  };

  const handleSubmenuBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      handleSubmenuClose();
    }
  };

  const handleSubmenuToggle = (item) => {
    const key = getItemKey(item);
    setOpenSubmenu((current) => (current === key ? null : key));
  };

  return (
    <nav
      className={`hidden-s hidden-m hidden-l hidden-xl ${styles.desktopMenu}`}
      data-name="desktopMenu"
    >
      {menuItems.map((item) => {
        const itemKey = getItemKey(item);
        const hasSubmenu =
          item._type === "menuColumnsItem" || item._type === "menuCardsItem";
        const topIcon = getMenuIcon(item.icon);
        const submenuOpen = isSubmenuOpen(itemKey);

        return (
          // Hover/focus wrapper keeps the mega-menu open across trigger + panel.
          // biome-ignore lint/a11y/noStaticElementInteractions: intentional hover menu container with keyboard via button/focus
          <div
            className={styles.menuItemOuter}
            key={itemKey}
            data-menu-item={item.label.toLowerCase().replaceAll(" ", "-")}
            data-active={isActive(item.href)}
            onMouseEnter={() => handleSubmenuOpen(item)}
            onMouseLeave={handleSubmenuClose}
            onFocus={() => handleSubmenuOpen(item)}
            onBlur={handleSubmenuBlur}
          >
            {hasSubmenu
              ? <>
                  <div className={`${styles.menuItem} ${styles.hasSubmenu}`}>
                    <button
                      type="button"
                      className={styles.menuItemLink}
                      aria-expanded={submenuOpen}
                      aria-haspopup="true"
                      aria-label={`${submenuOpen ? "Close" : "Open"} ${item.label} submenu`}
                      onClick={() => handleSubmenuToggle(item)}
                    >
                      <span className={styles.menuItemLabel}>{item.label}</span>

                      <span
                        className={styles.menuItemIcon}
                        dangerouslySetInnerHTML={{ __html: chevronDown }}
                      />
                    </button>
                  </div>

                  <div
                    className={styles.desktopSubmenu}
                    data-submenu-open={submenuOpen}
                    data-layout={
                      item._type === "menuCardsItem" ? "cards" : "columns"
                    }
                    data-lenis-prevent
                  >
                    <div className={styles.submenuContainer}>
                      {item._type === "menuColumnsItem" && (
                        <div className={styles.submenuColumns}>
                          {item.groups?.map((group) => (
                            <div
                              key={group._key || group.title}
                              className={styles.submenuColumn}
                            >
                              <div className={styles.submenuColumnTitle}>
                                {group.title}
                              </div>

                              <div className={styles.submenuColumnLinks}>
                                {group.links?.map((link) => (
                                  <Link
                                    key={link._key || link.label}
                                    href={link.href || "#"}
                                    className={styles.submenuColumnLink}
                                    onClick={handleSubmenuClose}
                                  >
                                    <span
                                      className={styles.submenuColumnLinkText}
                                    >
                                      {link.label}
                                    </span>

                                    <span
                                      className={styles.submenuColumnLinkIcon}
                                      dangerouslySetInnerHTML={{
                                        __html: menuArrowRight,
                                      }}
                                    />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {item._type === "menuCardsItem" && (
                        <div className={styles.submenuCards}>
                          {item.cards?.map((card) => {
                            const cardIcon = getMenuIcon(card.icon);

                            return (
                              <Link
                                key={card._key || card.label}
                                href={card.href || "#"}
                                className={styles.submenuCard}
                                onClick={handleSubmenuClose}
                              >
                                <div className={styles.submenuCardHeader}>
                                  {cardIcon && (
                                    <span
                                      className={styles.submenuCardIcon}
                                      dangerouslySetInnerHTML={{
                                        __html: cardIcon,
                                      }}
                                    />
                                  )}

                                  <span className={styles.submenuCardTitle}>
                                    {card.label}
                                  </span>
                                </div>

                                <div className={styles.submenuCardBody}>
                                  {card.description && (
                                    <p
                                      className={styles.submenuCardDescription}
                                    >
                                      {card.description}
                                    </p>
                                  )}

                                  <span
                                    className={styles.submenuCardArrow}
                                    dangerouslySetInnerHTML={{
                                      __html: menuArrowRight,
                                    }}
                                  />
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      )}

                      <HeaderAd ad={item.advert} onClick={handleSubmenuClose} />
                    </div>
                  </div>
                </>
              : <div className={styles.menuItem}>
                  <Link
                    href={item.href || "#"}
                    className={styles.menuItemLink}
                    onClick={handleSubmenuClose}
                  >
                    <span className={styles.menuItemLabel}>{item.label}</span>

                    {topIcon && (
                      <span
                        className={styles.menuItemIcon}
                        dangerouslySetInnerHTML={{ __html: topIcon }}
                      />
                    )}
                  </Link>
                </div>}
          </div>
        );
      })}
    </nav>
  );
}
