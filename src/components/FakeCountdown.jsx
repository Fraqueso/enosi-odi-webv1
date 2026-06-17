import { useState, useEffect } from 'react';

function format(total) {
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `00:${m}:${s}`;
}

export default function FakeCountdown({ start = 299 }) {
  const [secs, setSecs] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="garish-countdown" role="timer">{format(secs)}</span>;
}
