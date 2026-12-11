"use client";

// Next
import Link from "next/link";
import { usePathname } from "next/navigation";
// React
import { useEffect, useState } from "react";
// Components
import HeaderAd from "@/components/layouts/header/components/header-ad";
// Utils
import { getMenuIcon } from "@/components/layouts/header/utils/get-menu-icon";
// Styles
import styles from "@/styles/components/layouts/header/header-mobile-menu.module.scss";
// Icons
import { chevronDown, closeIcon, logo } from "@/utils/icons";

export default function HeaderMobileMenu({
  isOpen = false,
  onClose,
  menuItems = [],
}) {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [openNestedSubmenu, setOpenNestedSubmenu] = useState(null);

  const isActive = (href) => pathname === href;

  const getItemKey = (item) => item._key || item.label;

  const isSubmenuOpen = (item) => openSubmenu === getItemKey(item);

  const isNestedSubmenuOpen = (group) =>
    openNestedSubmenu === (group._key || group.title);

  const handleSubmenuToggle = (item) => {
    const key = getItemKey(item);
    setOpenSubmenu((current) => (current === key ? null : key));
    setOpenNestedSubmenu(null);
  };

  const handleNestedSubmenuToggle = (group) => {
    const key = group._key || group.title;
    setOpenNestedSubmenu((current) => (current === key ? null : key));
  };

  const handleLinkClick = () => {
    onClose();
    setOpenSubmenu(null);
    setOpenNestedSubmenu(null);
  };

  useEffect(() => {
    if (!isOpen) {
      setOpenSubmenu(null);
      setOpenNestedSubmenu(null);
    }
  }, [isOpen]);

  return (
    <>
      <nav
        className={`hidden-xxl ${styles.mobileMenu}`}
        data-toggled={isOpen}
        data-name="mobileMenu"
      >
        <div className={styles.mobileMenuHeader}>
          <Link
            href="/"
            className={styles.mobileMenuLogo}
            aria-label="Home"
            dangerouslySetInnerHTML={{ __html: logo }}
          />

          <button
            type="button"
            className={`${styles.mobileMenuToggle} ${styles.mobileMenuClose}`}
            onClick={onClose}
            aria-label="Close menu"
            dangerouslySetInnerHTML={{ __html: closeIcon }}
          />
        </div>

        <div className={styles.mobileMenuItems}>
          {menuItems.map((item) => {
            const itemKey = getItemKey(item);
            const hasSubmenu =
              item._type === "menuColumnsItem" ||
              item._type === "menuCardsItem";
            const topIcon = getMenuIcon(item.icon);

            return (
              <div
                key={itemKey}
                className={styles.mobileMenuItem}
                data-menu-item={item.label.toLowerCase().replaceAll(" ", "-")}
                data-active={isActive(item.href)}
              >
                {hasSubmenu
                  ? <>
                      <button
                        type="button"
                        className={styles.mobileMenuItemToggle}
                        data-submenu-open={isSubmenuOpen(item)}
                        aria-expanded={isSubmenuOpen(item)}
                        onClick={() => handleSubmenuToggle(item)}
                      >
                        <span className={styles.menuItemLabel}>
                          {item.label}
                        </span>

                        <span
                          className={styles.mobileMenuItemIcon}
                          dangerouslySetInnerHTML={{ __html: chevronDown }}
                        />
                      </button>

                      <div
                        className={styles.mobileSubmenu}
                        data-submenu-open={isSubmenuOpen(item)}
                      >
                        {item._type === "menuColumnsItem" &&
                          item.groups?.map((group) => (
                            <div
                              key={group._key || group.title}
                              className={styles.mobileSubmenuItem}
                            >
                              <button
                                type="button"
                                className={styles.mobileSubmenuItemToggle}
                                data-submenu-open={isNestedSubmenuOpen(group)}
                                aria-expanded={isNestedSubmenuOpen(group)}
                                data-menu-item={(group.title || "")
                                  .toLowerCase()
                                  .replaceAll(" ", "-")}
                                onClick={() => handleNestedSubmenuToggle(group)}
                              >
                                <span>{group.title}</span>

                                <span
                                  className={styles.mobileSubmenuItemChevron}
                                  dangerouslySetInnerHTML={{
                                    __html: chevronDown,
                                  }}
                                />
                              </button>

                              <div
                                className={styles.mobileNestedSubmenu}
                                data-submenu-open={isNestedSubmenuOpen(group)}
                              >
                                <div
                                  className={styles.mobileNestedSubmenuItems}
                                >
                                  {group.links?.map((link) => (
                                    <Link
                                      key={link._key || link.label}
                                      href={link.href || "#"}
                                      className={
                                        styles.mobileNestedSubmenuItemLink
                                      }
                                      onClick={handleLinkClick}
                                    >
                                      <span
                                        className={
                                          styles.mobileNestedSubmenuItemText
                                        }
                                      >
                                        {link.label}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}

                        {item._type === "menuCardsItem" &&
                          item.cards?.map((card) => {
                            const cardIcon = getMenuIcon(card.icon);

                            return (
                              <div
                                key={card._key || card.label}
                                className={styles.mobileSubmenuItem}
                              >
                                <Link
                                  href={card.href || "#"}
                                  className={styles.mobileSubmenuItemLink}
                                  data-menu-item={card.label
                                    .toLowerCase()
                                    .replaceAll(" ", "-")}
                                  onClick={handleLinkClick}
                                >
                                  {cardIcon && (
                                    <div
                                      className={styles.mobileSubmenuItemIcon}
                                      dangerouslySetInnerHTML={{
                                        __html: cardIcon,
                                      }}
                                    />
                                  )}

                                  <span>{card.label}</span>
                                </Link>

                                {card.description && (
                                  <p
                                    className={
                                      styles.mobileSubmenuItemDescription
                                    }
                                  >
                                    {card.description}
                                  </p>
                                )}
                              </div>
                            );
                          })}

                        {item.advert && (
                          <div className={styles.mobileMenuAd}>
                            <HeaderAd ad={item.advert} onClick={handleLinkClick} />
                          </div>
                        )}
                      </div>
                    </>
                  : <Link
                      href={item.href || "#"}
                      className={styles.mobileMenuItemLink}
                      onClick={handleLinkClick}
                    >
                      <span className={styles.menuItemLabel}>{item.label}</span>

                      {topIcon && (
                        <div
                          className={styles.mobileMenuItemIcon}
                          dangerouslySetInnerHTML={{ __html: topIcon }}
                        />
                      )}
                    </Link>}
              </div>
            );
          })}
        </div>
      </nav>

      <button
        type="button"
        className={`hidden-xxl ${styles.mobileMenuBackdrop}`}
        onClick={onClose}
        data-toggled={isOpen}
        aria-label="Close menu"
        tabIndex={isOpen ? 0 : -1}
      />
    </>
  );
}
