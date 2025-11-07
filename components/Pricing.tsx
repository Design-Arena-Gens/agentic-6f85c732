import { pricingTiers } from "../lib/data";
import styles from "./Pricing.module.css";

export function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="tag">Pricing</span>
          <h2 className="section-title">Bring Regard AI automation to your service stack</h2>
          <p className="section-subtitle">
            Choose the plan that suits your service commitments. Every plan includes GDPR compliance, secure data
            residency, and human handoff controls.
          </p>
        </div>
        <div className={styles.grid}>
          {pricingTiers.map((tier) => (
            <article
              key={tier.name}
              className={`${styles.card} ${tier.popular ? styles.popular : ""}`}
              aria-label={`${tier.name} plan`}
            >
              {tier.popular && <span className={styles.badge}>Most popular</span>}
              <h3>{tier.name}</h3>
              <p className={styles.price}>{tier.price}</p>
              <p className={styles.description}>{tier.description}</p>
              <ul className={styles.list}>
                {tier.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <a className={styles.button} href="#demo">
                {tier.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
