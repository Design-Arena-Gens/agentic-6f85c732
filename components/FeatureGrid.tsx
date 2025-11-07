import { features } from "../lib/data";
import styles from "./FeatureGrid.module.css";

export function FeatureGrid() {
  return (
    <section id="features" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="tag">Why Whatshep</span>
          <h2 className="section-title">Service automation with Regard AI as the copilot</h2>
          <p className="section-subtitle">
            Combine conversational intelligence, workflow orchestration, and observability in one WhatsApp-native
            platform. Whatshep handles repetitive work while your team focuses on relationships.
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.card} style={{ background: feature.gradient }}>
              <span className={styles.icon}>{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
