import SearchIcon from '@/assets/icons/Search';
import CrossIcon from '@/assets/icons/Cross';
import styles from './Seach.module.scss';

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function Search({
  value,
  onChange,
  placeholder = 'Search',
}: SearchProps) {
  return (
    <div className={styles.search}>
      <SearchIcon className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange('')}
          type="button"
        >
          <CrossIcon className={styles.icon} />
        </button>
      )}
    </div>
  );
}
