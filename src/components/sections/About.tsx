import Image from "next/image";
import styles from "./About.module.css";

import { assetPath } from "@/utils/assetPath";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.visual}>
          <div className={styles.decorativeFrame} />

          <div className={styles.image}>
            <Image
              src={assetPath("/images/studio/about.webp")}
              alt="French manicure carefully crafted at House of Nails"
              fill
              sizes="(max-width: 767px) 100vw, 480px"
            />
          </div>

          <span className={styles.imageCaption}>The art of care — 02</span>
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>Our philosophy</span>

          <h2 className={styles.title}>
            <span>More than nails.</span>
            <em>An art of care.</em>
          </h2>

          <div className={styles.description}>
            <p>
              At House of Nails, we believe beauty begins with attention to
              detail. Every appointment is a moment to slow down, feel cared
              for, and express your individuality.
            </p>

            <p>
              From timeless classics to personalized nail art, we combine
              precision, creativity, and thoughtful care to create nails that
              feel uniquely yours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
