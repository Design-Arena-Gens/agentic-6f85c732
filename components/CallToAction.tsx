import styles from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section id="demo" className={styles.section}>
      <div className="container">
        <div className={`${styles.wrapper} glass`}>
          <div>
            <h2>Deploy Whatshep in under an hour</h2>
            <p>
              Our onboarding specialists connect your WhatsApp Business API, migrate knowledge, and configure Regard AI to
              your guidelines. Launch with confidence and iterate in real time.
            </p>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href="#">
              Schedule guided launch
            </a>
            <a className={styles.secondary} href="#live-demo">
              Play in sandbox
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
