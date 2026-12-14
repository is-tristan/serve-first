// Next
import Image from "next/image";
import Link from "next/link";

// Sanity
import { urlFor } from "@/sanity/lib/image";
// Styles
import styles from "@/styles/components/layouts/header/header-desktop-menu.module.scss";
// Icons
import { menuArrowRight } from "@/utils/icons";

const imagePlaceholder = "/decoration/no-image-placeholder.webp";

export default function HeaderAd({ ad, onClick, className = "" }) {
  if (!ad) {
    return null;
  }

  const imageUrl = ad.image?.asset ? urlFor(ad.image).url() : imagePlaceholder;
  const linkText = ad.linkText;
  const linkLabel = ad.title || linkText || "View promotion";
  const rootClassName = [styles.headerAd, className].filter(Boolean).join(" ");

  if (!imageUrl && !ad.title && !ad.description && !ad.link) {
    return null;
  }

  const content = (
    <>
      <div className={styles.headerAdImage}>
        <Image
          src={imageUrl}
          alt={ad.image?.alt || ad.title || "Header Ad"}
          width={399}
          height={204}
          loading="lazy"
          quality={90}
          sizes="399px"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {(ad.title || ad.description || linkText) && (
        <div className={styles.headerAdContent}>
          {ad.title && <div className={styles.headerAdTitle}>{ad.title}</div>}

          {ad.description && <p>{ad.description}</p>}

          {linkText && (
            <span className={styles.headerAdLink}>
              <span>{linkText}</span>

              <span
                className={styles.headerAdLinkIcon}
                dangerouslySetInnerHTML={{ __html: menuArrowRight }}
              />
            </span>
          )}
        </div>
      )}
    </>
  );

  if (ad.link) {
    return (
      <Link
        href={ad.link}
        className={rootClassName}
        aria-label={linkLabel}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return <div className={rootClassName}>{content}</div>;
}
