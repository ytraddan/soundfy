import type { ReactNode } from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'disabled';
  onClick?: () => void;
}

export default function Button({
  children,
  variant = 'primary',
  onClick,
}: ButtonProps) {
  return (
    <button
      className={
        variant === 'disabled'
          ? styles.button
          : `${styles.button} ${styles[variant]} `
      }
      disabled={variant === 'disabled'}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
