import type { ReactNode } from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
  children: ReactNode;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export default function Button({
  children,
  disabled = false,
  variant = 'primary',
  onClick,
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} `}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
