'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

/**
 * /ping page
 *
 * Fetches GET /api/ping on mount and renders the response.
 * Shows a loading state, then either the message + timestamp fields
 * or a red error message if the backend is unreachable.
 */

interface PingResponse {
  message: string;
  timestamp: string;
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: string;
}

type Status = 'loading' | 'success' | 'error';

export default function PingPage(): JSX.Element {
  const [status, setStatus] = useState<Status>('loading');
  const [data, setData] = useState<PingResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    const run = async (): Promise<void> => {
      try {
        const res = await fetch('http://localhost:3000/api/ping');
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const json = (await res.json()) as ApiEnvelope<PingResponse> | PingResponse;

        // Support both the project's { success, data } envelope and a raw shape.
        const payload: PingResponse =
          'data' in json && json.data !== undefined
            ? (json as ApiEnvelope<PingResponse>).data!
            : (json as PingResponse);

        if (!cancelled) {
          setData(payload);
          setStatus('success');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Ping</h1>
      <p className={styles.subtitle}>
        Liveness check against <code>GET /api/ping</code>.
      </p>

      <div className={styles.card}>
        {status === 'loading' && <p className={styles.loading}>Loading…</p>}

        {status === 'error' && (
          <p className={styles.error} role="alert">
            Could not reach backend
          </p>
        )}

        {status === 'success' && data !== null && (
          <>
            <div className={styles.row}>
              <span className={styles.label}>message</span>
              <span className={styles.value}>{data.message}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>timestamp</span>
              <span className={styles.value}>{data.timestamp}</span>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
