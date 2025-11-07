import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <span>🤖</span>
            <div>
              <strong>Whatshep Service</strong>
              <p>Regard AI automation for WhatsApp-first service teams.</p>
            </div>
          </div>
          <div className={styles.links}>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">Support</a>
            <a href="#demo">Status</a>
          </div>
          <div className={styles.meta}>
            <span>© {new Date().getFullYear()} Whatshep Service</span>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
