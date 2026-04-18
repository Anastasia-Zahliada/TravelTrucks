import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BookingForm } from "@/components/camper-details/booking-form";
import { Icon } from "@/components/ui/icon";
import { getCamperById, getCamperReviews } from "@/lib/api";
import styles from "./page.module.css";

type CamperDetailsPageProps = {
  params: Promise<{ camperId: string }>;
};

export async function generateMetadata({
  params,
}: CamperDetailsPageProps): Promise<Metadata> {
  const { camperId } = await params;

  try {
    const camper = await getCamperById(camperId);

    return {
      title: camper.name,
      description: camper.description,
    };
  } catch {
    return {
      title: "Camper details",
    };
  }
}

function formatLocation(location: string) {
  return location
    .split(",")
    .map((part) => part.trim())
    .reverse()
    .join(", ");
}

function formatFormLabel(form: string) {
  if (form === "panel_van") return "Panel truck";
  if (form === "integrated") return "Integrated";
  if (form === "semi_integrated") return "Semi Integrated";

  return "Alcove";
}

function formatAmenityLabel(amenity: string) {
  if (amenity === "ac") return "AC";
  if (amenity === "tv") return "TV";

  return amenity.charAt(0).toUpperCase() + amenity.slice(1);
}

function getVehicleDetailsTags(camper: Awaited<ReturnType<typeof getCamperById>>) {
  const tags: string[] = [formatAmenityLabel(camper.transmission)];

  if (camper.amenities.includes("ac")) {
    tags.push("AC");
  }

  tags.push(formatAmenityLabel(camper.engine));

  if (camper.amenities.includes("kitchen")) {
    tags.push("Kitchen");
  }

  if (camper.amenities.includes("radio")) {
    tags.push("Radio");
  }

  tags.push(formatFormLabel(camper.form));

  return tags.slice(0, 6);
}

export default async function CamperDetailsPage({
  params,
}: CamperDetailsPageProps) {
  const { camperId } = await params;

  try {
    const [camper, reviews] = await Promise.all([
      getCamperById(camperId),
      getCamperReviews(camperId),
    ]);
    const vehicleDetailsTags = getVehicleDetailsTags(camper);

    return (
      <main className={styles.page}>
        <section className={styles.topSection}>
          <div className={styles.leftColumn}>
            <section className={styles.galleryColumn}>
              <div className={styles.mainImageWrapper}>
                <Image
                  className={styles.mainImage}
                  src={camper.gallery[0]?.original}
                  alt={camper.name}
                  width={640}
                  height={480}
                  unoptimized
                  priority
                />
              </div>

              <div className={styles.thumbs}>
                {camper.gallery.slice(0, 4).map((image, index) => (
                  <div
                    className={`${styles.thumbWrapper} ${
                      index === 0 ? styles.thumbActive : ""
                    }`}
                    key={image.original}
                  >
                    <Image
                      className={styles.thumb}
                      src={image.thumb}
                      alt={camper.name}
                      width={121}
                      height={88}
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </section>

          </div>

          <div className={styles.sideColumn}>
            <div className={styles.infoCard}>
              <h1 className={styles.title}>{camper.name}</h1>

              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <Icon
                    name="star-filled"
                    width={16}
                    height={16}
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

              <p className={styles.price}>€{camper.price}</p>
              <p className={styles.description}>{camper.description}</p>
            </div>

            <section className={styles.detailsCard}>
              <h2 className={styles.detailsTitle}>Vehicle details</h2>

              <ul className={styles.detailsTags}>
                {vehicleDetailsTags.map((tag) => (
                  <li className={styles.detailTag} key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>

              <dl className={styles.detailsList}>
                <div className={styles.detailsRow}>
                  <dt>Form</dt>
                  <dd>{formatFormLabel(camper.form)}</dd>
                </div>
                <div className={styles.detailsRow}>
                  <dt>Length</dt>
                  <dd>{camper.length}</dd>
                </div>
                <div className={styles.detailsRow}>
                  <dt>Width</dt>
                  <dd>{camper.width}</dd>
                </div>
                <div className={styles.detailsRow}>
                  <dt>Height</dt>
                  <dd>{camper.height}</dd>
                </div>
                <div className={styles.detailsRow}>
                  <dt>Tank</dt>
                  <dd>{camper.tank}</dd>
                </div>
                <div className={styles.detailsRow}>
                  <dt>Consumption</dt>
                  <dd>{camper.consumption}</dd>
                </div>
              </dl>
            </section>
          </div>
        </section>

        <section className={styles.bottomSection}>
          <section className={styles.reviewsSection}>
            <h2 className={styles.sectionTitle}>Reviews</h2>
            <ul className={styles.reviewsList}>
              {reviews.map((review) => (
                <li className={styles.reviewCard} key={review.id}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.reviewAvatar}>
                      {review.reviewer_name.slice(0, 1)}
                    </div>
                    <div>
                      <p className={styles.reviewerName}>{review.reviewer_name}</p>
                      <div className={styles.reviewStars}>
                        {Array.from({ length: 5 }, (_, index) => (
                          <Icon
                            name={
                              index < review.reviewer_rating
                                ? "star-filled"
                                : "star-outline"
                            }
                            className={
                              index < review.reviewer_rating
                                ? styles.reviewStarActive
                                : styles.reviewStar
                            }
                            key={`${review.id}-${index}`}
                            width={15}
                            height={14}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className={styles.reviewComment}>{review.comment}</p>
                </li>
              ))}
            </ul>
          </section>

          <BookingForm camperId={camperId} />
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
