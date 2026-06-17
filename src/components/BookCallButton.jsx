import { useState } from 'react';
import { BOOKING_URL } from '../data/constants';

export default function BookCallButton({ children = 'Book a call', className = '', ariaLabel }) {
  const [busy, setBusy] = useState(false);

  const handleClick = () => {
    setBusy(true);
    // The link opens in a new tab; reset the resting state shortly after.
    setTimeout(() => setBusy(false), 1500);
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      aria-busy={busy ? 'true' : 'false'}
      onClick={handleClick}
    >
      {busy ? 'Opening...' : children}
    </a>
  );
}
