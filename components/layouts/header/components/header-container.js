import { getNavigation } from "@/sanity/lib/queries"
import { resolveMenuItems } from "@/components/layouts/header/items/menu-items-data"

import styles from "@/styles/components/layouts/header/header.module.scss"

import HeaderLogo from "@/components/layouts/header/components/header-logo"
import HeaderMenu from "@/components/layouts/header/components/header-menu"
import HeaderActions from "@/components/layouts/header/components/header-actions"

export default async function HeaderContainer() {

    const navigation = await getNavigation()
    const menuItems = resolveMenuItems(navigation)

    return (

        <div className={`container ${styles.headerContainer}`}>

            <HeaderLogo />

            <HeaderMenu menuItems={menuItems} />

            <HeaderActions menuItems={menuItems} />

        </div>

    )

}
