import styles from './IconButton.module.css';

export default function IconButton({
  icon,
  label,
  onClick,
  size = 'sm',
  variant = 'ghost',
  type = 'button',
  className = '',
  disabled = false,
}) {
  const classes = [
    styles.button,
    styles[size],
    styles[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={label}
      title={label}
      disabled={disabled}
    >
      {icon}
    </button>
  );
}
