import { clsx } from 'clsx';
import { Icon } from '../../icons';

import styles from './ExpertBadge.module.scss';

export type ExpertBadgeVariant = 'default' | 'expert';
export type ExpertBadgeSize = 'm' | 's';

const variantClass: Record<ExpertBadgeVariant, string> = {
  default: '',
  expert: styles.expert,
};

export interface ExpertBadgeProps {
  variant?: ExpertBadgeVariant;

  size?: ExpertBadgeSize;
  className?: string;
}

export const ExpertBadge = ({ variant = 'default', size = 'm', className }: ExpertBadgeProps) => {
  const isSmall = size === 's';
  const glyphSize = isSmall ? 15 : 20;

  return (
    <span className={clsx(styles.root, isSmall && styles.sizeS, variantClass[variant], className)} aria-hidden>
      <span className={styles.glyph}>
        <Icon.Expert size={20} width={glyphSize} height={glyphSize} />
      </span>
    </span>
  );
};
