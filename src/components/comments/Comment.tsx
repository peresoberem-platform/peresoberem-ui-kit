import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import EditIcon from '../../icons/Edit';
import { Avatar } from '../avatar';
import { CardFooterStat } from '../cards/CardFooterStat';
import { IconButton } from '../icon-buttons/IconButton';
import { Text } from '../typography';
import { UserBox } from '../user/UserBox';

import styles from './Comment.module.scss';

export interface CommentProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  userName: ReactNode;
  date?: ReactNode;
  avatarUrl?: string;
  avatarAlt?: string;
  isEditable?: boolean;
  onEditClick?: () => void;
  editAriaLabel?: string;
  text: ReactNode;
  lineClamp?: number | null;
  readMoreLabel?: ReactNode;
  collapseLabel?: ReactNode;
  defaultExpanded?: boolean;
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
  hideReply?: boolean;
}

export const Comment = ({
  userName,
  date,
  avatarUrl,
  avatarAlt,
  isEditable = false,
  onEditClick,
  editAriaLabel = 'Редактировать',
  text,
  lineClamp = 6,
  readMoreLabel = '(читать дальше)',
  collapseLabel = '(свернуть)',
  defaultExpanded = false,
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
  const [expanded, setExpanded] = useState(defaultExpanded);

  useEffect(() => {
    const node = textRef.current;

    if (node == null || lineClamp == null || expanded) return;

    const measure = () => setIsTruncated(node.scrollHeight > node.clientHeight + 1);

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(node);

    return () => observer.disconnect();
  }, [lineClamp, text, expanded]);

  return (
    <article className={clsx(styles.root, className)} {...rest}>
      <UserBox
        className={styles.user}
        name={userName}
        dateTime={date}
        layout="stacked"
        avatar={
          <Avatar size="md">
            {avatarUrl ? <Avatar.Image src={avatarUrl} alt={avatarAlt ?? ''} /> : null}
            <Avatar.Fallback>{(avatarAlt ?? '').slice(0, 1)}</Avatar.Fallback>
          </Avatar>
        }
        icon={
          isEditable ? (
            <IconButton
              size="xs"
              variant="outline"
              icon={<EditIcon />}
              aria-label={editAriaLabel}
              onClick={onEditClick}
            />
          ) : undefined
        }
      />

      <Text variant="textProblemCompact"
        ref={textRef}
        className={styles.text}
        lineClamp={expanded ? undefined : (lineClamp ?? undefined)}
      >
        {text}
      </Text>

      {lineClamp != null && (isTruncated || expanded) && (
        <button
          type="button"
          className={styles.readMore}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <Text variant="linksAccent" as="span">{expanded ? collapseLabel : readMoreLabel}</Text>
        </button>
      )}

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
            <Text variant="titleAccent" as="span">{replyLabel}</Text>
          </button>
        )}
      </div>
    </article>
  );
};
