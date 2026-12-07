import React, { useEffect, useState } from 'react';

export const ROTATING_ROLES = [
  'Data Analyst',
  'AI Engineer',
  'ML Engineer',
  'Data Engineer',
  'Backend Dev',
];

interface RotatingRoleProps {
  className?: string;
  intervalMs?: number;
  typingSpeedMs?: number;
  deleteSpeedMs?: number;
}

const RotatingRole: React.FC<RotatingRoleProps> = ({
  className = '',
  intervalMs = 1400,
  typingSpeedMs = 80,
  deleteSpeedMs = 45,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState(ROTATING_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const currentRole = ROTATING_ROLES[roleIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const fullRoleTyped = displayedRole === currentRole;
    const roleDeleted = displayedRole === '';
    const delay = fullRoleTyped && !isDeleting
      ? intervalMs
      : isDeleting
        ? deleteSpeedMs
        : typingSpeedMs;

    const timeout = setTimeout(() => {
      if (fullRoleTyped && !isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (roleDeleted && isDeleting) {
        setIsDeleting(false);
        setRoleIndex((currentIndex) => (currentIndex + 1) % ROTATING_ROLES.length);
        return;
      }

      const nextLength = displayedRole.length + (isDeleting ? -1 : 1);
      setDisplayedRole(currentRole.slice(0, nextLength));
    }, delay);

    return () => clearTimeout(timeout);
  }, [currentRole, deleteSpeedMs, displayedRole, intervalMs, isDeleting, reducedMotion, typingSpeedMs]);

  return (
    <>
      <span className="sr-only">{ROTATING_ROLES.join(', ')}</span>
      <span
        className={`inline-flex items-baseline whitespace-nowrap transition-colors duration-300 ${className}`}
        aria-hidden="true"
      >
        <span>{reducedMotion ? ROTATING_ROLES[0] : (displayedRole || '\u00A0')}</span>
        {!reducedMotion && <span className="ml-0.5 animate-pulse">|</span>}
      </span>
    </>
  );
};

export default RotatingRole;
