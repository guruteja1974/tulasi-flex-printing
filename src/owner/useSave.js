import { useState } from 'react';
import { useOwner } from './OwnerContext.jsx';
import { callService, ServiceError } from './service.js';

// Sends one change to the owner service. `prepare` gives what is sent.
export function useSave(onDone) {
  const { session, end } = useOwner();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const save = async (prepare) => {
    setBusy(true);
    setError(null);
    try {
      onDone(await callService('save', await prepare(), session.token));
    } catch (problem) {
      setBusy(false);
      setError((problem instanceof ServiceError ? problem : new ServiceError('failed')).text);
      if (problem.code === 'session-over') setTimeout(end, 2500);
    }
  };
  return { save, busy, error, setError };
}
