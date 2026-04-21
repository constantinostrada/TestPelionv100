'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

interface Stats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}

interface StatsApiResponse {
  success: boolean;
  data?: Stats;
  error?: string;
}

type Status = 'loading' | 'success' | 'error';

const STAT_LABELS: Record<keyof Stats, string> = {
  totalUsers: 'Total users',
  activeUsers: 'Active users',
  inactiveUsers: 'Inactive users',
};

export default function StatsPage(): JSX.Element {
  const [status, setStatus] = useState<Status>('loading');
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStats(): Promise<void> {
      try {
        const res = await fetch('http://localhost:3000/api/stats');
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const body = (await res.json()) as StatsApiResponse;
        if (!body.success || !body.data) {
          throw new Error(body.error ?? 'Invalid response payload');
        }
        if (!cancelled) {
          setStats(body.data);
          setStatus('success');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    }

    void fetchStats();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Stats</h1>
      <p className={styles.subtitle}>Aggregate user statistics</p>

      {status === 'loading' && <p className={styles.loading}>Loading…</p>}

      {status === 'error' && (
        <p className={styles.error} role="alert">
          Backend unreachable
        </p>
      )}

      {status === 'success' && stats && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            {(Object.keys(STAT_LABELS) as (keyof Stats)[]).map((key) => (
              <tr key={key}>
                <th scope="row">{STAT_LABELS[key]}</th>
                <td>{stats[key]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
