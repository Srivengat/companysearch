import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';
import StatePanel from './StatePanel.jsx';
import panelStyles from './StatePanel.module.css';

export default function ErrorState({ message, onRetry }) {
  return (
    <StatePanel
      icon={<FiAlertTriangle size={22} />}
      tone="danger"
      role="alert"
      title="Unable to load company directory"
      description={
        message ||
        'Something went wrong while fetching or parsing the company CSV file.'
      }
      actions={
        onRetry && (
          <button
            type="button"
            className={panelStyles.primaryBtn}
            onClick={onRetry}
          >
            <FiRefreshCw size={14} aria-hidden="true" />
            <span>Try again</span>
          </button>
        )
      }
    />
  );
}
