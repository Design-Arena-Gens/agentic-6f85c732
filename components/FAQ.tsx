import { faqs } from "../lib/data";
import styles from "./FAQ.module.css";

export function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <span className="tag">FAQ</span>
            <h2 className="section-title">Answers to common questions</h2>
            <p className="section-subtitle">
              Everything you need to know about rolling out Whatshep Service. Still curious? Start a chat with the bot or
              reach out to our success engineers.
            </p>
          </div>
          <div className={styles.items}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.item}>
                <summary>
                  <span>{faq.question}</span>
                  <span className={styles.icon}>+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
