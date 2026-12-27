import type { ReactNode } from 'react';

import { labelIconSlot, type LabelIconPosition, type LabelSize } from '../styles/surfaces/labelSurface.styles';

export function LabelSurfaceContent({
  icon,
  iconPosition = 'start',
  size = 'md',
  children,
}: {
  icon?: ReactNode;
  iconPosition?: LabelIconPosition;
  size?: LabelSize;
  children: ReactNode;
}) {
  const iconNode =
    icon != null ? <span className={labelIconSlot({ size, iconPosition })}>{icon}</span> : null;

  return (
    <>
      {iconPosition === 'end' ? null : iconNode}
      {children}
      {iconPosition === 'end' ? iconNode : null}
    </>
  );
}
