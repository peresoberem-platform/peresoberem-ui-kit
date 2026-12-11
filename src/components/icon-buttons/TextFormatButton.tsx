import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { forwardRef } from 'react';

import type { GlyphProps } from '../../icons';
import BoldIcon from '../../icons/Bold';
import BullitIcon from '../../icons/Bullit';
import ItalicIcon from '../../icons/Italic';
import LinkIcon from '../../icons/Link';

import { BaseIconButton } from './BaseIconButton';

import styles from './TextFormatButton.module.scss';

export type TextFormatButtonIcon = 'title' | 'bold' | 'italic' | 'bullet' | 'link' | 'numbered';
export type TextFormatButtonVariant = 'default' | 'active';

const variantClass: Record<TextFormatButtonVariant, string> = {
  default: '',
  active: styles.stateActive,
};

const glyphByIcon: Partial<Record<TextFormatButtonIcon, ComponentType<GlyphProps>>> = {
  bold: BoldIcon,
  italic: ItalicIcon,
  bullet: BullitIcon,
  link: LinkIcon,
};

function NumberedListGlyph() {
  return (
    <span className={styles.numberedGlyph}>
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="18" viewBox="0 0 20 18" fill="none">
      <path d="M20 17.5H6V16H20V17.5Z" fill="#101820"/>
      <path d="M1.88965 9.9375C2.12965 9.9375 2.37035 9.96734 2.61035 10.0273C2.85018 10.0873 3.06313 10.1863 3.24902 10.3242C3.44102 10.4562 3.59401 10.6335 3.70801 10.8555C3.82801 11.0775 3.8877 11.3536 3.8877 11.6836C3.88768 11.8876 3.84947 12.0798 3.77148 12.2598C3.69949 12.4337 3.60339 12.5989 3.4834 12.7549C3.36941 12.9109 3.23968 13.0545 3.0957 13.1865C2.95776 13.3185 2.81959 13.4389 2.68164 13.5469C2.55578 13.6487 2.41175 13.7563 2.25 13.8701C2.09401 13.9781 1.94101 14.0985 1.79102 14.2305C1.64103 14.3625 1.50853 14.5061 1.39453 14.6621C1.28053 14.8181 1.21248 14.9898 1.18848 15.1758H3.87891V16.2012H0V15.3193C1.56574e-05 15.0675 0.0364788 14.8368 0.108398 14.627C0.186398 14.411 0.288062 14.2122 0.414062 14.0322C0.540027 13.8523 0.683767 13.687 0.845703 13.5371C1.01369 13.3871 1.18538 13.249 1.35938 13.123C1.52711 13.0032 1.69176 12.8863 1.85352 12.7725C2.01551 12.6585 2.16013 12.5447 2.28613 12.4307C2.41213 12.3107 2.5138 12.1903 2.5918 12.0703C2.66978 11.9503 2.70898 11.8244 2.70898 11.6924C2.70897 11.5905 2.68465 11.5008 2.63672 11.4229C2.58881 11.339 2.52323 11.2698 2.43945 11.2158C2.36146 11.1558 2.26814 11.1101 2.16016 11.0801C2.05816 11.0501 1.94994 11.0352 1.83594 11.0352C1.62599 11.0352 1.416 11.0744 1.20605 11.1523C1.00218 11.2243 0.816355 11.3355 0.648438 11.4854L0.0537109 10.5762C0.28171 10.3722 0.555048 10.2164 0.873047 10.1084C1.19092 9.99445 1.52981 9.93754 1.88965 9.9375Z" fill="#101820"/>
      <path d="M20 9.54395H6V8.04395H20V9.54395Z" fill="#101820"/>
      <path d="M2.79004 6.20117H1.64648V1.48535L1.02539 2.00684L0.386719 1.18848L1.74609 0H2.79004V6.20117Z" fill="#101820"/>
      <path d="M20 1.5H6V0H20V1.5Z" fill="#101820"/>
      </svg>
    </span>
  );
}

export interface TextFormatButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: TextFormatButtonIcon;
  variant?: TextFormatButtonVariant;
}

export const TextFormatButton = forwardRef<HTMLButtonElement, TextFormatButtonProps>(
  function TextFormatButton(
    { icon, variant = 'default', className, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {
    const Glyph = glyphByIcon[icon];

    return (
      <BaseIconButton
        ref={ref}
        className={clsx(styles.root, variantClass[variant], className)}
        aria-label={ariaLabel ?? icon}
        glyphClassName={styles.glyph}
        glyph={
          icon === 'title' ? (
            <span className={styles.titleGlyph}>H</span>
          ) : icon === 'numbered' ? (
            <NumberedListGlyph />
          ) : (
            Glyph && <Glyph />
          )
        }
        {...rest}
      />
    );
  },
);
