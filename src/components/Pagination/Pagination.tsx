import { TRACKS_PER_PAGE } from '@/constants/api';
import Button from '../Button/Button';
import styles from './Pagination.module.scss';

interface PaginationProps {
  page: number;
  count: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, count, onChange }: PaginationProps) {
  const isFirst = page === 1;
  const isLast = count < TRACKS_PER_PAGE;

  if (isFirst && isLast) {
    return null;
  }

  return (
    <nav className={styles.pagination} aria-label="Search pagination">
      <Button
        variant="primary"
        disabled={isFirst}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </Button>
      <Button
        variant="primary"
        disabled={isLast}
        onClick={() => onChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
