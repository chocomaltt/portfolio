import React, { useEffect, useMemo, useState } from 'react';

export const ROTATING_ROLES = [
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
  intervalMs = 1200,
  typingSpeedMs = 80,
  deleteSpeedMs = 45,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const currentRole = ROTATING_ROLES[roleIndex];
  const minWidth = useMemo(
    () => Math.min(...ROTATING_ROLES.map((role) => role.length)),
    [],
  );

  useEffect(() => {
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
  }, [currentRole, deleteSpeedMs, displayedRole, intervalMs, isDeleting, typingSpeedMs]);

  return (
    <span
      className={`inline-block whitespace-nowrap transition-colors duration-300 ${className}`}
      style={{ minWidth: `${minWidth}ch` }}
      aria-live="polite"
    >
      <span>{displayedRole || ' '}</span>
      <span className="ml-0.5 animate-pulse" aria-hidden="true">|</span>
    </span>
  );
};

export default RotatingRole;
