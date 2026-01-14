'use client';

import { useEffect, useState } from 'react';

export default function PerformanceTimer() {
  const [elapsed, setElapsed] = useState(0);
  const [startTime] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 10);

    return () => clearInterval(interval);
  }, [startTime]);

  const seconds = (elapsed / 1000).toFixed(2);
  const color = elapsed < 1000 ? '#10b981' : elapsed < 3000 ? '#f59e0b' : '#ef4444';

  return (
    <div className="perf-timer" style={{ borderColor: color, color }}>
      <span className="perf-label">Page Load Time</span>
      {seconds}s
    </div>
  );
}
