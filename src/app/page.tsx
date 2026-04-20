import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'TestPelionv100 — Home',
};

export default function HomePage(): JSX.Element {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1 className={styles.title}>
          TestPelionv100
        </h1>
        <p className={styles.subtitle}>
          Production-ready Next.js + TypeScript · Clean Architecture
        </p>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Architecture Layers</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.cardBadge}>Domain</span>
            <h3>Entities &amp; Rules</h3>
            <p>Pure business logic. Zero external dependencies. Entities, Value Objects, Repository interfaces.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.cardBadge}>Application</span>
            <h3>Use Cases</h3>
            <p>Orchestrates the domain. Each use case has a single <code>execute(dto)</code> method.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.cardBadge}>Infrastructure</span>
            <h3>Adapters &amp; I/O</h3>
            <p>DB clients, HTTP clients, loggers, and external APIs. Implements domain interfaces.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.cardBadge}>Interfaces</span>
            <h3>Controllers &amp; Routes</h3>
            <p>Thin entry points. Validates input, calls a use case, serialises the response.</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>REST API</h2>
        <div className={styles.apiList}>
          <div className={styles.apiItem}>
            <code className={styles.method}>GET</code>
            <code>/api/users</code>
            <span>List all active users</span>
          </div>
          <div className={styles.apiItem}>
            <code className={styles.method}>POST</code>
            <code>/api/users</code>
            <span>Create a new user</span>
          </div>
          <div className={styles.apiItem}>
            <code className={styles.method}>GET</code>
            <code>/api/users/:id</code>
            <span>Get a user by ID</span>
          </div>
          <div className={styles.apiItem}>
            <code className={styles.method}>PATCH</code>
            <code>/api/users/:id</code>
            <span>Update a user</span>
          </div>
          <div className={styles.apiItem}>
            <code className={styles.methodDelete}>DELETE</code>
            <code>/api/users/:id</code>
            <span>Delete a user</span>
          </div>
        </div>
      </section>
    </main>
  );
}
