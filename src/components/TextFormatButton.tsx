import type { ComponentType } from 'react';

import type { IconProps } from '../icons';
import {
  IconBold40PxLine,
  IconBullit40PxLine,
  IconItalic40PxLine,
  IconLink40PxLine,
} from '../icons';

import styles from './TextFormatButton.module.css';

export type TextFormatButtonIcon = 'title' | 'bold' | 'italic' | 'bullet' | 'link' | 'numbered';
export type TextFormatButtonState = 'default' | 'inactive' | 'active';

const stateClass: Record<TextFormatButtonState, string> = {
  default: '',
  inactive: styles.stateInactive,
  active: styles.stateActive,
};

const iconComponents: Partial<Record<TextFormatButtonIcon, ComponentType<IconProps>>> = {
  bold: IconBold40PxLine,
  italic: IconItalic40PxLine,
  bullet: IconBullit40PxLine,
  link: IconLink40PxLine,
};

function NumberedListGlyph() {
  return (
    <svg viewBox="0 0 20 20" className={styles.numberedGlyph} aria-hidden>
      <path d="M1.3 5.2v-.9h1.5v4.4h-1v-3.5h-.5z" />
      <path d="M1 14.9v-.7l1.3-1.3c.3-.3.4-.5.4-.8 0-.3-.2-.6-.6-.6-.3 0-.6.1-.9.3l-.2-.8c.4-.2.8-.4 1.3-.4.9 0 1.4.6 1.4 1.4 0 .6-.3 1-.8 1.4l-.8.8h1.6v.8z" />
      <path d="M6.6 5.7h12.4v1.2H6.6z" />
      <path d="M6.6 8.8h12.4V10H6.6z" />
      <path d="M6.6 12h12.4v1.2H6.6z" />
      <path d="M6.6 15.1h12.4v1.2H6.6z" />
    </svg>
  );
}

export interface TextFormatButtonProps {
  icon: TextFormatButtonIcon;
  state?: TextFormatButtonState;
  className?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export const TextFormatButton = ({
  icon,
  state = 'default',
  className,
  disabled,
  title,
  'aria-label': ariaLabel,
  onClick,
}: TextFormatButtonProps) => {
  const Icon = iconComponents[icon];
  const label = ariaLabel ?? icon;

  return (
    <button
      type="button"
      className={[styles.root, stateClass[state], className].filter(Boolean).join(' ')}
      disabled={disabled}
      title={title}
      aria-label={label}
      onClick={onClick}
    >
      <span className={styles.glyph}>
        {icon === 'title' ? (
          <span className={styles.titleGlyph}>H</span>
        ) : icon === 'numbered' ? (
          <NumberedListGlyph />
        ) : (
          Icon && <Icon width="100%" height="100%" aria-hidden />
        )}
      </span>
    </button>
  );
};
