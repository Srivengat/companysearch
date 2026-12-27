import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopyToClipboard(resetDelayMs = 2000) {
  const [toastMessage, setToastMessage] = useState('');
  const [copiedValue, setCopiedValue] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (value, label = 'Value') => {
      if (!value) return false;

      let succeeded = false;

      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          succeeded = true;
        }
      } catch {
        succeeded = false;
      }

      if (timerRef.current) clearTimeout(timerRef.current);

      if (succeeded) {
        setCopiedValue(value);
        setToastMessage(`${label} copied to clipboard`);
      } else {
        setCopiedValue('');
        setToastMessage(`Could not copy ${label.toLowerCase()} automatically`);
      }

      timerRef.current = setTimeout(() => {
        setCopiedValue('');
        setToastMessage('');
      }, resetDelayMs);

      return succeeded;
    },
    [resetDelayMs]
  );

  return { copy, copiedValue, toastMessage };
}
