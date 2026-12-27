import { FiCheckCircle } from 'react-icons/fi';
import styles from './Toast.module.css';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <FiCheckCircle size={15} className={styles.icon} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
