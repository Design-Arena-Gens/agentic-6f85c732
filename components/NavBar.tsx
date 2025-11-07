import Link from "next/link";
import styles from "./NavBar.module.css";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Live Demo", href: "#live-demo" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" }
];

export function NavBar() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <Link href="/" className={styles.brand}>
            <span className={styles.mark}>🤖</span>
            <div>
              <strong>Whatshep Service</strong>
              <span>Regard AI automation</span>
            </div>
          </Link>

          <nav className={styles.nav}>
            {navItems.map((item) => (
              <a key={item.href} className={styles.link} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a className={styles.secondaryButton} href="#pricing">
              View plans
            </a>
            <a className={styles.primaryButton} href="#demo">
              Launch sandbox
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
