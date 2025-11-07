import { testimonials } from "../lib/data";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="tag">Proof in the threads</span>
          <h2 className="section-title">Teams trust Whatshep to elevate service</h2>
          <p className="section-subtitle">
            From eCommerce to logistics, Regard AI powers consistent, regulatory-safe conversations while humans focus on
            relationships that matter.
          </p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className={styles.card}>
              <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>
              <div className={styles.meta}>
                <strong>{testimonial.name}</strong>
                <span>
                  {testimonial.role} &mdash; {testimonial.company}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
