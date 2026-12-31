"use client";

import { useEffect, useRef, useState } from "react";
import { serviceCategories } from "../../data/services.data";
import styles from "./PriceListModal.module.css";

type PriceListModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialCategory: string;
};

export default function PriceListModal({
  isOpen,
  onClose,
  initialCategory,
}: PriceListModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [activeCategory, setActiveCategory] = useState<string | null>(
    initialCategory,
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const toggleCategory = (categoryId: string) => {
    setActiveCategory((current) =>
      current === categoryId ? null : categoryId,
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="price-list-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close service menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>

          <span className={styles.eyebrow}>House of Nails</span>

          <h2 id="price-list-title" className={styles.title}>
            Service <em>menu.</em>
          </h2>

          <p className={styles.description}>
            Discover our treatments and find the perfect service for you.
          </p>
        </header>

        <div className={styles.content}>
          {serviceCategories.map((category) => {
            const isExpanded = activeCategory === category.id;

            return (
              <section key={category.id} className={styles.category}>
                <h3 className={styles.categoryHeading}>
                  <button
                    type="button"
                    className={styles.categoryButton}
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`services-${category.id}`}
                  >
                    <span>{category.title}</span>

                    <span className={styles.categoryIcon} aria-hidden="true">
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>
                </h3>

                <div
                  id={`services-${category.id}`}
                  className={styles.serviceList}
                  hidden={!isExpanded}
                >
                  {category.services.map((service) => (
                    <div key={service.id} className={styles.serviceRow}>
                      <span className={styles.serviceName}>{service.name}</span>

                      <span className={styles.servicePrice}>
                        {service.price !== null
                          ? `$${service.price.toFixed(2)}`
                          : ""}
                      </span>

                      <a
                        href={service.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.bookLink}
                        aria-label={`Book ${service.name} (opens in a new tab)`}
                      >
                        Book
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M6 18L18 6M6 6H18V18"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <footer className={styles.footer}>
          <p>
            All prices are in CAD. Additional services and final pricing are
            available through our online booking system.
          </p>
        </footer>
      </div>
    </dialog>
  );
}
