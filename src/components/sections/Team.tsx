import Image from "next/image";
import styles from "./Team.module.css";

import { assetPath } from "@/utils/assetPath";

const teamMembers = [
  {
    name: "Anna",
    role: "Studio Owner",
    image: assetPath("/images/team/anna.webp"),
  },
  {
    name: "Iryna",
    role: "Top Artist",
    image: assetPath("/images/team/iryna.webp"),
  },
  {
    name: "Diana",
    role: "Top Artist",
    image: assetPath("/images/team/diana.webp"),
  },
  {
    name: "Olga",
    role: "Top Artist",
    image: assetPath("/images/team/olga.webp"),
  },
  {
    name: "Diana F.",
    role: "Nail Artist",
    image: assetPath("/images/team/diana_f.webp"),
  },
  {
    name: "Kate",
    role: "Nail Artist",
    image: assetPath("/images/team/kate.webp"),
  },
  {
    name: "Sofiia",
    role: "Nail Artist",
    image: assetPath("/images/team/sofiia.webp"),
  },
];

export default function Team() {
  return (
    <section id="team" className={styles.team}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Our Team</p>

          <h2 className={styles.title}>
            Meet the <em>artists.</em>
          </h2>

          <p className={styles.description}>
            A team of passionate nail artists united by creativity, precision
            and a love for beautiful details.
          </p>
        </div>

        <div className={styles.teamVisual}>
          <div className={styles.teamFrame} />

          <div className={styles.teamImage}>
            <Image
              src={assetPath("/images/team/team_2.webp")}
              alt="House of Nails team"
              fill
              sizes="(max-width: 767px) 100vw, 1200px"
            />
          </div>

          <span className={styles.imageCaption}>
            The people behind the beauty
          </span>
        </div>

        <div className={styles.grid}>
          {teamMembers.map((member) => (
            <article key={member.image} className={styles.card}>
              <div className={styles.portrait}>
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>

              <div className={styles.memberInfo}>
                <h3 className={styles.memberName}>{member.name}</h3>

                <p className={styles.memberRole}>{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
