'use client';
import { useEffect, useState } from 'react';
import { analyticsAllowed, choose, resetChoice, savedChoice, startAnalytics, type Choice } from '../lib/analytics';
import styles from './Analytics.module.css';

export default function Analytics(){
  const [asking, setAsking] = useState(false);
  useEffect(() => {
    if (!analyticsAllowed()) return;
    const choice = savedChoice();
    if (choice) void startAnalytics(choice);
    else setAsking(true);
  }, []);
  if (!asking) return null;
  const answer = (choice: Choice) => { setAsking(false); choose(choice); };
  return <section className={styles.banner} aria-label="Cookie choice">
    <p>Can we use cookies to see how this site is used? It shows us what to fix. We never record what you type. <a href="/privacy#cookies">Details</a></p>
    <div>
      <button type="button" onClick={() => answer('no')}>No thanks</button>
      <button type="button" onClick={() => answer('yes')}>Yes, that&apos;s fine</button>
    </div>
  </section>;
}

export function ChangeChoice(){
  return <button type="button" className={styles.change} onClick={resetChoice}>Change my cookie choice</button>;
}
