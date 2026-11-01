import { useEffect, useRef, useState } from 'react';
import styles from './Dropdown.module.scss';
import ChevronDown from '@/assets/icons/ChevronDown';
import ChevronUp from '@/assets/icons/ChevronUp';

interface DropdownProps<T extends readonly string[]> {
  options: T;
  activeOption: T[number];
  placeholder?: string;
  onChange: (activeOption: T[number]) => void;
}

export default function Dropdown<T extends readonly string[]>({
  options,
  activeOption,
  onChange,
  placeholder = 'Select Item',
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(option: string) {
    onChange(option);
    setIsOpen(false);
  }

  return (
    <div className={styles.dropdown} ref={ref}>
      <button
        className={isOpen ? `${styles.isOpen} ${styles.title}` : styles.title}
        aria-label={isOpen ? 'Close dropdown' : 'Open dropdown'}
        onClick={() => setIsOpen((isOpen) => !isOpen)}
        type="button"
      >
        <span>{isOpen ? placeholder : activeOption}</span>
        {isOpen ? (
          <ChevronUp className={styles.icon} />
        ) : (
          <ChevronDown className={styles.icon} />
        )}
      </button>

      {isOpen && (
        <ul className={styles.list}>
          {options.map((option) => (
            <li key={option}>
              <button
                className={styles.option}
                onClick={() => handleSelect(option)}
                type="button"
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
