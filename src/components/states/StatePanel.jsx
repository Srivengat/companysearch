import styles from './StatePanel.module.css';

export default function StatePanel({
  icon,
  tone = 'neutral',
  role = 'status',
  title,
  description,
  tips = [],
  actions = null,
}) {
  return (
    <section
      className={`${styles.panel} ${tone === 'danger' ? styles.danger : ''}`}
      role={role}
    >
      {icon && (
        <div
          className={`${styles.iconWrap} ${tone === 'danger' ? styles.iconDanger : ''}`}
          aria-hidden="true"
        >
          {icon}
        </div>
      )}

      <div className={styles.copy}>
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      {tips.length > 0 && (
        <ul className={styles.tips}>
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      )}

      {actions && <div className={styles.actions}>{actions}</div>}
    </section>
  );
}
