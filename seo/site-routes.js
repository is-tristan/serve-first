import {
  company,
  explore,
  footerPolicyItems,
  products,
  solutions,
} from "@/components/layouts/footer/items/footer-items-data";
import { menuItemsData } from "@/components/layouts/header/items/menu-items-data";

const extraPaths = [
  "/",
  "/get-a-demo",
  "/legal/accessibility",
  "/cx-is-broken",
];

function collectPaths(items = []) {
  return items.flatMap((item) => {
    const paths = [];

    if (item.href) {
      paths.push(item.href);
    }

    if (item.groups) {
      for (const group of item.groups) {
        for (const link of group.links || []) {
          paths.push(link.href);
        }
      }
    }

    if (item.cards) {
      for (const card of item.cards) {
        paths.push(card.href);
      }
    }

    if (item.submenu) {
      paths.push(...collectPaths(item.submenu));
    }

    return paths;
  });
}

function isPagePath(path) {
  return (
    typeof path === "string" &&
    path.startsWith("/") &&
    !path.startsWith("//") &&
    !/\.[a-z0-9]+$/i.test(path)
  );
}

export function getSitePaths() {
  const footerPaths = [company, solutions, products, explore].flatMap((group) =>
    group.items.map((item) => item.href),
  );

  const paths = [
    ...extraPaths,
    ...collectPaths(menuItemsData),
    ...footerPaths,
    ...footerPolicyItems.map((item) => item.href),
  ];

  return [
    ...new Set(
      paths
        .filter(isPagePath)
        .map((path) => (path === "/" ? path : path.replace(/\/$/, ""))),
    ),
  ];
}
