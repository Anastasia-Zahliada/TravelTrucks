"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import type { CamperGalleryItem } from "@/types/campers";
import styles from "./camper-gallery.module.css";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

type CamperGalleryProps = {
  camperName: string;
  images: CamperGalleryItem[];
};

export function CamperGallery({ camperName, images }: CamperGalleryProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const sortedImages = useMemo(
    () =>
      [...images].sort(
        (firstImage, secondImage) => firstImage.order - secondImage.order,
      ),
    [images],
  );

  return (
    <section className={styles.gallery}>
      <Swiper
        className={styles.mainSlider}
        modules={[Navigation, Thumbs]}
        navigation
        spaceBetween={16}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
      >
        {sortedImages.map((image, index) => (
          <SwiperSlide className={styles.mainSlide} key={image.id}>
            <Image
              className={styles.mainImage}
              src={image.original}
              alt={camperName}
              width={638}
              height={505}
              unoptimized
              priority={index === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        className={styles.thumbsSlider}
        modules={[FreeMode, Thumbs]}
        freeMode
        watchSlidesProgress
        slidesPerView={4}
        spaceBetween={8}
        onSwiper={setThumbsSwiper}
      >
        {sortedImages.map((image) => (
          <SwiperSlide className={styles.thumbSlide} key={`${image.id}-thumb`}>
            <Image
              className={styles.thumbImage}
              src={image.thumb}
              alt={camperName}
              width={154}
              height={144}
              unoptimized
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
