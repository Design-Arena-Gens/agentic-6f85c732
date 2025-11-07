import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <span className="tag">Whatshep Service</span>
            <h1>
              Regard AI bot that <span>owns WhatsApp service</span>
            </h1>
            <p>
              Automate customer engagement with an always-on AI operator. Whatshep Service routes, answers, and
              resolves WhatsApp conversations with the nuance of your best human agent.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="#live-demo">
                Try the bot
              </a>
              <a className={styles.secondaryButton} href="#pricing">
                Explore pricing
              </a>
            </div>
            <ul className={styles.metrics}>
              <li>
                <strong>3s</strong>
                <span>Average response time</span>
              </li>
              <li>
                <strong>92%</strong>
                <span>Resolution automation</span>
              </li>
              <li>
                <strong>40+</strong>
                <span>Languages supported</span>
              </li>
            </ul>
          </div>

          <div className={styles.preview}>
            <div className={`${styles.card} glass`}>
              <header>
                <span className={styles.cardTitle}>Live conversation</span>
                <span className={styles.status}>Auto-pilot</span>
              </header>
              <div className={styles.chat}>
                <div className={styles.customer}>
                  <span>Customer</span>
                  <p>Hi! Can Whatshep confirm if my order #9182 ships today?</p>
                </div>
                <div className={styles.agent}>
                  <span>Whatshep</span>
                  <p>
                    Hey Jordan! I see order #9182 queued for dispatch at 6:30 PM. I&rsquo;ll notify you when it leaves
                    the hub and share tracking.
                  </p>
                </div>
                <div className={styles.customer}>
                  <span>Customer</span>
                  <p>Perfect, thanks. Can you add a delivery note for the concierge?</p>
                </div>
                <div className={styles.agent}>
                  <span>Whatshep</span>
                  <p>
                    Note added: &ldquo;Leave with concierge on arrival.&rdquo; Anything else I can tackle while we wait?
                  </p>
                </div>
              </div>
              <footer>
                <div>
                  <span className={styles.statLabel}>Sentiment</span>
                  <strong>Positive</strong>
                </div>
                <div>
                  <span className={styles.statLabel}>Status</span>
                  <strong>Resolved</strong>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
