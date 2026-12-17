import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async function and tracks its status.
 * Requests are cancelled with AbortController when the component unmounts
 * or the dependencies change, so stale responses never overwrite newer ones.
 *
 * Status is derived rather than set inside the effect: each result is tagged
 * with the request key it belongs to, and any mismatch means "loading".
 *
 * @param {(signal: AbortSignal) => Promise<any>} asyncFn
 * @param {Array} deps  values the request depends on (e.g. a route param)
 */
export function useAsync(asyncFn, deps = []) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const key = JSON.stringify([...deps, attempt]);

  useEffect(() => {
    const controller = new AbortController();
    asyncFn(controller.signal)
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ key, data: null, error });
      });
    return () => controller.abort();
    // asyncFn is recreated every render; `key` captures everything it depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  const isCurrent = result.key === key;
  const status = !isCurrent ? 'loading' : result.error ? 'error' : 'success';

  return {
    status,
    isLoading: status === 'loading',
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    retry,
  };
}
