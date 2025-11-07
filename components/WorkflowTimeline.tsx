import { steps } from "../lib/data";
import styles from "./WorkflowTimeline.module.css";

export function WorkflowTimeline() {
  return (
    <section id="workflow" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <span className="tag">Activation flow</span>
            <h2 className="section-title">Launch service automation in three precise moves</h2>
            <p className="section-subtitle">
              Regard AI guides every configuration detail—connect WhatsApp, ingest knowledge, and set policies. The bot
              learns from your transcripts and applies governance automatically.
            </p>
          </div>
          <div className={styles.timeline}>
            {steps.map((step, index) => (
              <article key={step.title} className={styles.item}>
                <div className={styles.marker}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className={styles.content}>
                  <h3>{step.title}</h3>
                  <p className={styles.caption}>{step.caption}</p>
                  <p className={styles.detail}>{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
