import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { CamperForm, CamperListItem } from "@/types/campers";
import styles from "./catalog-page.module.css";

type CamperCardProps = {
  camper: CamperListItem;
  imagePriority?: boolean;
};

function formatLocation(location: string) {
  const parts = location.split(",").map((part) => part.trim());

  return parts.reverse().join(", ");
}

function formatFormLabel(form: CamperForm) {
  if (form === "panel_van") return "Panel Van";
  if (form === "integrated") return "Integrated";
  if (form === "semi_integrated") return "Semi Integrated";

  return "Alcove";
}

export function CamperCard({
  camper,
  imagePriority = false,
}: CamperCardProps) {
  return (
    <article className={styles.card}>
      <Image
        className={styles.cardImage}
        src={camper.coverImage}
        alt={camper.name}
        width={292}
        height={320}
        priority={imagePriority}
      />

      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <div>
            <h2 className={styles.cardTitle}>{camper.name}</h2>
            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <Icon
                  name="star-filled"
                  width={14}
                  height={14}
                  className={styles.starIcon}
                />
                {camper.rating}({camper.totalReviews} Reviews)
              </span>
              <span className={styles.metaItem}>
                <Icon
                  name="location"
                  width={16}
                  height={16}
                  className={styles.metaIcon}
                />
                {formatLocation(camper.location)}
              </span>
            </div>
          </div>

          <p className={styles.price}>€{camper.price}</p>
        </div>

        <p className={styles.cardDescription}>{camper.description}</p>

        <ul className={styles.badges}>
          <li className={styles.badge}>
            <Icon
              name="fuel"
              width={20}
              height={20}
              className={styles.badgeIcon}
            />
            {camper.engine}
          </li>
          <li className={styles.badge}>
            <Icon
              name="transmission"
              width={20}
              height={15}
              className={styles.badgeIcon}
            />
            {camper.transmission}
          </li>
          <li className={styles.badge}>
            <Icon
              name="vehicle"
              width={15}
              height={13}
              className={styles.badgeIcon}
            />
            {formatFormLabel(camper.form)}
          </li>
        </ul>

        <Link
          className={`primary-button ${styles.cardButton}`}
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Show more
        </Link>
      </div>
    </article>
  );
}
