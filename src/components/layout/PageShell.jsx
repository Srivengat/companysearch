import styles from './PageShell.module.css';

export default function PageShell({ title, subtitle, children }) {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        {(title || subtitle) && (
          <section className={styles.headingBlock}>
            {title && <h1 className={styles.title}>{title}</h1>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </section>
        )}
        {children}
      </div>
    </main>
  );
}
