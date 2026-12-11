import { clsx } from 'clsx';
import { forwardRef, useState, type HTMLAttributes } from 'react';

import styles from './Avatar.module.scss';

export type AvatarSize = 'lg' | 'md' | 'sm';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: AvatarSize;
  alt: string;
  src?: string;
}

const letterPattern = /\p{L}/u;

function lettersFromAlt(alt: string) {
  let letters = '';
  for (const word of alt.trim().split(/\s+/)) {
    if (word === '' || letters.length === 2) break;
    for (const char of word) {
      if (!letterPattern.test(char)) continue;
      letters += char.toLocaleUpperCase('ru');
      break;
    }
  }
  return letters;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = 'md', alt, src, className, ...rest },
  ref,
) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = src != null && src !== '' && failedSrc !== src;
  const letters = lettersFromAlt(alt);

  return (
    <span
      ref={ref}
      className={clsx(styles.root, styles[size], showImage ? styles.photo : styles.fallback, className)}
      {...rest}
      role="img"
      aria-label={alt}
    >
      {showImage ? (
        <img
          ref={(node) => {
            if (src != null && node?.complete && node.naturalWidth === 0) setFailedSrc(src);
          }}
          className={styles.image}
          src={src}
          alt=""
          aria-hidden
          onError={() => {
            if (src != null) setFailedSrc(src);
          }}
        />
      ) : (
        letters !== '' && <span aria-hidden>{letters}</span>
      )}
    </span>
  );
});
