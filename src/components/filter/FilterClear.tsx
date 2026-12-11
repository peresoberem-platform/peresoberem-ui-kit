import { clsx } from 'clsx';

import { Text } from '../typography/Text';
import CloseIcon from '../../icons/Close';

import styles from './FilterClear.module.scss';

export interface FilterClearProps {
  label: string;
  onClick?: () => void;
  className?: string;
}

export const FilterClear = ({ label, onClick, className }: FilterClearProps) => (
  <button
    type="button"
    className={clsx(styles.root, className)}
    onClick={onClick}
  >
    <Text variant="pageTitlesBase" as="span">
      {label}
    </Text>

    <span className={styles.icon} aria-hidden>
      <CloseIcon style={{ width: 20, height: 20 }} />
    </span>
  </button>
);
