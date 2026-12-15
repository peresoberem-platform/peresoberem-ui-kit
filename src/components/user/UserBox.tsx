import type { HTMLAttributes, ReactNode } from 'react';
import { tv } from 'tailwind-variants';

export type UserBoxSize = 'md' | 'sm';
export type UserBoxLayout = 'stacked' | 'inline';

export interface UserBoxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  avatar?: ReactNode;
  icon?: ReactNode;
  name?: ReactNode;
  karma?: ReactNode;
  dateTime?: ReactNode;
  size?: UserBoxSize;
  layout?: UserBoxLayout;
}

const userBox = tv({
  slots: {
    root: 'flex flex-row items-center gap-[5px] w-full min-w-0 bg-transparent',
    body: 'flex flex-1 flex-col gap-y-[5px] min-w-0',
    line: 'flex flex-nowrap items-center gap-[5px] w-full min-w-0',
    slot: 'inline-flex shrink-0',
    texts: 'flex flex-1 items-center gap-[5px] min-w-0',
    name: 'min-w-0 overflow-hidden text-ellipsis whitespace-nowrap font-card font-medium text-[15px] leading-[18px] text-general-black',
    karma: 'inline-flex shrink-0 items-center gap-[5px] font-card font-medium text-[15px] leading-[18px] whitespace-nowrap text-general-blue',
    inlineDate:
      'hidden shrink-0 items-center gap-[5px] font-card font-[200] text-[15px] leading-[18px] whitespace-nowrap text-general-black',
    dateBelow:
      'block shrink-0 font-card font-[200] text-[15px] leading-[18px] whitespace-nowrap text-general-black',
    mark: 'block shrink-0 text-general-blue -translate-y-0.5',
    icon: 'ml-auto',
  },
  variants: {
    size: {
      md: {},
      sm: {
        name: 'font-light text-[12px] leading-[14px]',
      },
    },
    layout: {
      stacked: {},
      inline: {
        inlineDate: 'inline-flex max-[767px]:hidden',
        dateBelow: 'hidden max-[767px]:block',
      },
    },
  },
  defaultVariants: { size: 'md', layout: 'stacked' },
});

const Dot = ({ className }: { className: string }) => (
  <svg className={className} width="5" height="5" viewBox="0 0 5 5" aria-hidden>
    <circle cx="2.5" cy="2.5" r="2.5" fill="currentColor" />
  </svg>
);

export const UserBox = ({
  avatar,
  icon,
  name,
  karma,
  dateTime,
  size = 'md',
  layout = 'stacked',
  className,
  ...rest
}: UserBoxProps) => {
  const styles = userBox({ size, layout });
  const showKarma = size !== 'sm' && karma != null;
  const showDate = size !== 'sm' && dateTime != null;
  const hasTextBeforeDate = name != null || showKarma;

  return (
    <div className={styles.root({ className })} {...rest}>
      {avatar != null && <span className={styles.slot()}>{avatar}</span>}
      <div className={styles.body()}>
        <div className={styles.line()}>
          <span className={styles.texts()}>
            {name != null && <span className={styles.name()}>{name}</span>}
            {showKarma && name != null && <Dot className={styles.mark()} />}
            {showKarma && <span className={styles.karma()}>{karma}</span>}
            {layout === 'inline' && showDate && (
              <span className={styles.inlineDate()}>
                {hasTextBeforeDate && <Dot className={styles.mark()} />}
                {dateTime}
              </span>
            )}
          </span>
          {icon != null && <span className={styles.icon({ className: styles.slot() })}>{icon}</span>}
        </div>
        {showDate && <div className={styles.dateBelow()}>{dateTime}</div>}
      </div>
    </div>
  );
};
