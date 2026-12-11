"use client";

import { usePathname } from "next/navigation";
// React & Next
import { useState } from "react";

// Components
import Button from "@/components/handlers/buttons";
// Config
import { getHeaderType } from "@/components/layouts/header/components/header-config";
import HeaderMobileMenu from "@/components/layouts/header/components/header-mobile-menu";

// Styles
import styles from "@/styles/components/layouts/header/header.module.scss";
import stylesMobileMenu from "@/styles/components/layouts/header/header-mobile-menu.module.scss";

// Icons
import { chevronRightAlt } from "@/utils/icons";

export default function HeaderActions({ menuItems }) {
  const pathname = usePathname();
  const headerType = getHeaderType(pathname);
  const isProductVisionHeader = headerType === "productVisionHeader";
  const isMinimalHeader = headerType === "minimal";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      {isProductVisionHeader
        ? <div
            className={`${styles.headerActions} ${styles.productVisionHeaderActions}`}
          >
            <div className={`${styles.productVisionHeaderButtons}`}>
              <Button
                text="Back to Serve First"
                href="/"
                className={`textLink colorLight ${styles.textLinkBtn}`}
                hasAnimation={false}
              />
            </div>
          </div>
        : isMinimalHeader
          ? <div className={`${styles.headerActions}`}>
              <div className={`${styles.headerButtons}`}>
                <Button
                  text="Request a demo"
                  href="/get-a-demo"
                  className={`light ${styles.primaryBtn}`}
                  icon={chevronRightAlt}
                  hasAnimation={false}
                />
              </div>
            </div>
          : <div className={`${styles.headerActions}`}>
              <div className={`${styles.headerButtons}`}>
                <Button
                  text="Sign in"
                  href="https://app.servefirst.co.uk/user/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`textLink colorDark ${styles.textLinkBtn}`}
                  hasAnimation={false}
                  icon={null}
                />

                <Button
                  text="Request a demo"
                  href="/get-a-demo"
                  className={`primary ${styles.primaryBtn}`}
                  icon={chevronRightAlt}
                  hasAnimation={false}
                />
              </div>

              <button
                type="button"
                className={`hidden-xxl ${stylesMobileMenu.mobileMenuToggle}`}
                onClick={toggleMobileMenu}
                data-name="mobileMenuToggle"
                aria-expanded={isMobileMenuOpen}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <span className={stylesMobileMenu.mobileMenuToggleItem} />

                <span className={stylesMobileMenu.mobileMenuToggleItem} />

                <span className={stylesMobileMenu.mobileMenuToggleItem} />
              </button>
            </div>}

      {!isProductVisionHeader && !isMinimalHeader && (
        <HeaderMobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          menuItems={menuItems}
        />
      )}
    </>
  );
}
