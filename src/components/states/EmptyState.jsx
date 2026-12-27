import { FiDatabase, FiRefreshCw } from 'react-icons/fi';
import StatePanel from './StatePanel.jsx';
import panelStyles from './StatePanel.module.css';

export default function EmptyState({ onReload }) {
  return (
    <StatePanel
      icon={<FiDatabase size={22} />}
      title="No company records available"
      description="The dataset loaded successfully, but it does not contain any valid company rows to search yet."
      tips={[
        'Verify public/data/companies.csv contains company rows below the header line.',
        'Ensure required columns exist: company_number, name, state, and status.',
      ]}
      actions={
        onReload && (
          <button
            type="button"
            className={panelStyles.secondaryBtn}
            onClick={onReload}
          >
            <FiRefreshCw size={14} aria-hidden="true" />
            <span>Reload dataset</span>
          </button>
        )
      }
    />
  );
}
