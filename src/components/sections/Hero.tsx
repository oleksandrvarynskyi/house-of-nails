import { ArrowUpRight } from "lucide-react";
import styles from "./Hero.module.css";

import { assetPath } from "@/utils/assetPath";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.background} aria-hidden="true" />

      <span className={styles.monogram} aria-hidden="true">
        HN
      </span>

      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Calgary · Nail Studio</span>

          <h1 className={styles.title}>
            <span>Beauty in</span>
            <span>
              every <em>detail.</em>
            </span>
          </h1>

          <p className={styles.description}>
            Thoughtfully crafted nails.
            <br />
            Timeless beauty. Uniquely yours.
          </p>

          <a href="#contact" className={styles.bookingButton}>
            Book an Appointment
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </a>
        </div>

        <div className={styles.visual}>
          <div className={styles.decorativeArc} aria-hidden="true" />

          <div className={styles.mainImage}>
            <img
              src={assetPath("/images/hero/hero-main.webp")}
              alt="French manicure by House of Nails"
            />
          </div>

          <div className={styles.secondaryImage}>
            <img
              src={assetPath("/images/hero/hero-secondary.webp")}
              alt="Pastel green manicure by House of Nails"
            />
          </div>

          <span className={styles.imageCaption}>The Art of Nails — 01</span>
        </div>

        <div className={styles.sideLabel}>
          <span>Beauty · Precision · Artistry</span>
          <span className={styles.sideLine} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
