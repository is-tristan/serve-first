import { menuIconMap } from "@/utils/icons"

export function getMenuIcon(iconKey) {
    if (!iconKey) {
        return null
    }

    return menuIconMap[iconKey] || null
}
