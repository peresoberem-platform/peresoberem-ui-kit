import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import { CardFooterStat } from '../cards/CardFooterStat';
import { Text } from '../typography';
import { UserBox } from '../user/UserBox';
import type { UserProfileExpertIconVariant } from '../user/UserProfileExpertIcon';

import styles from './Comment.module.scss';

export interface CommentProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  userName: ReactNode;
  /** Дата вида «День Месяц Год в Час:Минута» */
  date?: ReactNode;
  avatarVariant?: UserProfileExpertIconVariant;
  /** Иконка редактирования справа от UserBox (Figma: 6303:128592 — Various=Own) */
  isEditable?: boolean;
  onEditClick?: () => void;
  editAriaLabel?: string;
  text: ReactNode;
  /** Обрезать текст до N строк. `null` — не обрезать */
  lineClamp?: number | null;
  /** Подпись под обрезанным текстом */
  readMoreLabel?: ReactNode;
  /** С обработчиком подпись становится кнопкой, без него — обычным текстом */
  onReadMoreClick?: () => void;
  likeCount?: number;
  doubleLikeCount?: number;
  dislikeCount?: number;
  commentCount?: number;
  onLikeClick?: () => void;
  onDoubleLikeClick?: () => void;
  onDislikeClick?: () => void;
  onCommentsClick?: () => void;
  replyLabel?: ReactNode;
  onReplyClick?: () => void;
  /** Скрыть кнопку «Ответить» */
  hideReply?: boolean;
}

/**
 * Комментарий (Figma: 6303:128590 — State=Public, Various=Max;
 * 6303:128592 — с иконкой редактирования, `isEditable`).
 */
export const Comment = ({
  userName,
  date,
  avatarVariant,
  isEditable = false,
  onEditClick,
  editAriaLabel = 'Редактировать',
  text,
  lineClamp = 6,
  readMoreLabel = '(читать дальше)',
  onReadMoreClick,
  likeCount = 0,
  doubleLikeCount = 0,
  dislikeCount = 0,
  commentCount = 0,
  onLikeClick,
  onDoubleLikeClick,
  onDislikeClick,
  onCommentsClick,
  replyLabel = 'Ответить',
  onReplyClick,
  hideReply = false,
  className,
  ...rest
}: CommentProps) => {
  const textRef = useRef<HTMLElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  // Подпись нужна только когда текст правда не поместился. У обрезанного
  // блока clientHeight зафиксирован высотой lineClamp строк, поэтому смену
  // самого текста ResizeObserver не увидит — отсюда text в зависимостях.
  useEffect(() => {
    const node = textRef.current;

    if (node == null || lineClamp == null) return;

    // Дробные высоты строк дают расхождение в доли пикселя — берём запас.
    const measure = () => setIsTruncated(node.scrollHeight > node.clientHeight + 1);

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(node);

    return () => observer.disconnect();
  }, [lineClamp, text]);

  return (
    <article className={clsx(styles.root, className)} {...rest}>
      <UserBox
        className={clsx(styles.user, isEditable && styles.userEditable)}
        userName={userName}
        date={date}
        avatarVariant={avatarVariant}
        actionType={isEditable ? 'edit' : undefined}
        onActionClick={onEditClick}
        actionAriaLabel={editAriaLabel}
      />

      <Text.Contents.Text.ProblemCompact
        ref={textRef}
        className={styles.text}
        lineClamp={lineClamp ?? undefined}
      >
        {text}
      </Text.Contents.Text.ProblemCompact>

      {lineClamp != null &&
        isTruncated &&
        (onReadMoreClick != null ? (
          <button type="button" className={styles.readMore} onClick={onReadMoreClick}>
            <Text.Links.Accent as="span">{readMoreLabel}</Text.Links.Accent>
          </button>
        ) : (
          <Text.Links.Accent as="span">{readMoreLabel}</Text.Links.Accent>
        ))}

      <div className={styles.bottom}>
        <div className={styles.stats}>
          <div className={styles.reactions}>
            <CardFooterStat type="like" count={likeCount} onClick={onLikeClick} />
            <CardFooterStat type="doubleLike" count={doubleLikeCount} onClick={onDoubleLikeClick} />
            <CardFooterStat type="dislike" count={dislikeCount} onClick={onDislikeClick} />
          </div>

          <CardFooterStat type="comments" count={commentCount} onClick={onCommentsClick} />
        </div>

        {!hideReply && (
          <button type="button" className={styles.reply} onClick={onReplyClick}>
            <Text.Service.Title.Accent as="span">{replyLabel}</Text.Service.Title.Accent>
          </button>
        )}
      </div>
    </article>
  );
};
