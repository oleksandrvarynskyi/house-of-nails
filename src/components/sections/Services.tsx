"use client";

import { useState } from "react";
import Image from "next/image";
import { serviceCategories } from "@/data/services";
import PriceListModal from "./PriceListModal";
import styles from "./Services.module.css";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section id="services" className={styles.services}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Our Services</p>

          <h2 className={styles.title}>
            Beauty, tailored <em>to you.</em>
          </h2>

          <p className={styles.description}>
            From timeless manicures to complete nail care experiences, discover
            treatments designed around you.
          </p>
        </div>

        <div className={styles.grid}>
          {serviceCategories.map((category) => (
            <article key={category.id} className={styles.card}>
              <div
                className={`${styles.visual} ${
                  category.images.length > 1 ? styles.combined : ""
                }`}
              >
                {category.images.map((image, imageIndex) => (
                  <div key={image} className={styles.image}>
                    <Image
                      src={image}
                      alt={`${category.title} — ${imageIndex + 1}`}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                    />
                  </div>
                ))}
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{category.title}</h3>

                <p className={styles.cardDescription}>{category.description}</p>

                <div className={styles.cardFooter}>
                  <span className={styles.price}>
                    From ${category.startingPrice.toFixed(2)}
                  </span>

                  <button
                    type="button"
                    className={styles.detailsButton}
                    onClick={() => setSelectedCategory(category.id)}
                    aria-haspopup="dialog"
                  >
                    View Services
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCategory !== null && (
        <PriceListModal
          isOpen={true}
          initialCategory={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </section>
  );
}
