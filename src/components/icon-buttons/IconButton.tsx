import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';

import {
  ArrowBackCircleButton,
  type ArrowBackCircleTone,
  type ArrowBackCircleVariant,
} from './ArrowBackCircleButton';
import { CardActionIconButton, type CardActionIconId } from './CardActionIconButton';
import {
  CardActionRoundButton,
  type CardActionRoundButtonIcon,
  type CardActionRoundButtonVariant,
} from './CardActionRoundButton';
import { ChevronCircleButton, type ChevronCircleDirection, type ChevronCircleTone } from './ChevronCircleButton';
import { CloseCircleButton } from './CloseCircleButton';
import { ControlPanelIcon, type ControlPanelIconName, type ControlPanelIconTone } from './ControlPanelIcon';
import {
  NotificationIconButton,
  type NotificationIconButtonVariant,
} from './NotificationIconButton';
import { ProfileActionIcon, type ProfileActionIconName } from './ProfileActionIcon';
import { QueIcon, type QueIconStyle } from './QueIcon';
import { SearchIconButton, type SearchIconButtonVariant } from './SearchIconButton';
import { TextFormatButton, type TextFormatButtonIcon } from './TextFormatButton';
import {
  UserProfileActionButton,
  type UserProfileActionButtonIcon,
} from './UserProfileActionButton';
import { VisibilityCircleButton } from './VisibilityCircleButton';

type ButtonAttrs = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

export type IconButtonProps =
  | (ButtonAttrs & { icon: 'close'; tone?: 'default' | 'white' })
  | (ButtonAttrs & { icon: 'chevron'; direction?: ChevronCircleDirection; tone?: ChevronCircleTone })
  | (ButtonAttrs & { icon: 'visibility'; visible?: boolean })
  | (ButtonAttrs & { icon: 'back'; tone?: ArrowBackCircleTone; shape?: ArrowBackCircleVariant })
  | (ButtonAttrs & { icon: 'search'; tone?: SearchIconButtonVariant })
  | (ButtonAttrs & { icon: 'notification'; tone?: NotificationIconButtonVariant })
  | (ButtonAttrs & { icon: 'question'; glyph?: QueIconStyle })
  | (ButtonAttrs & { icon: CardActionIconId; shape?: 'bare' })
  | (ButtonAttrs & {
      icon: CardActionRoundButtonIcon;
      shape: 'round';
      tone?: CardActionRoundButtonVariant;
    })
  | (ButtonAttrs & { icon: UserProfileActionButtonIcon; shape: 'profile' })
  | (ButtonAttrs & { icon: ProfileActionIconName; shape: 'menu' })
  | (ButtonAttrs & { icon: ControlPanelIconName; tone?: ControlPanelIconTone })
  | (ButtonAttrs & { icon: TextFormatButtonIcon; shape: 'format'; selected?: boolean });

function omit<T extends object, K extends keyof T>(value: T, ...keys: K[]): Omit<T, K> {
  const copy = { ...value } as Omit<T, K> & Partial<Pick<T, K>>;
  for (const key of keys) delete copy[key];
  return copy;
}

const panelIcons = new Set<ControlPanelIconName>([
  'tipsOn',
  'tipsOff',
  'online',
  'offline',
  'instruction',
]);

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(props, ref) {
  if (props.icon === 'close') {
    const { tone = 'default', ...button } = omit(props, 'icon');
    return (
      <CloseCircleButton ref={ref} variant={tone === 'white' ? 'white' : 'default'} {...button} />
    );
  }

  if (props.icon === 'chevron') {
    const { direction, tone, ...button } = omit(props, 'icon');
    return <ChevronCircleButton ref={ref} direction={direction} tone={tone} {...button} />;
  }

  if (props.icon === 'visibility') {
    const { visible, ...button } = omit(props, 'icon');
    return <VisibilityCircleButton ref={ref} visible={visible} {...button} />;
  }

  if (props.icon === 'back') {
    const { tone, shape, ...button } = omit(props, 'icon');
    return <ArrowBackCircleButton ref={ref} tone={tone} variant={shape} {...button} />;
  }

  if (props.icon === 'search') {
    const { tone, ...button } = omit(props, 'icon');
    return <SearchIconButton ref={ref} variant={tone} {...button} />;
  }

  if (props.icon === 'notification') {
    const { tone, ...button } = omit(props, 'icon');
    return <NotificationIconButton ref={ref} variant={tone} {...button} />;
  }

  if (props.icon === 'question') {
    const { glyph, ...button } = omit(props, 'icon');
    return <QueIcon ref={ref} icon={glyph} {...button} />;
  }

  if ('shape' in props && props.shape === 'round') {
    const { icon, tone, ...button } = omit(props, 'shape');
    return <CardActionRoundButton ref={ref} icon={icon} variant={tone} {...button} />;
  }

  if ('shape' in props && props.shape === 'profile') {
    const { icon, ...button } = omit(props, 'shape');
    return <UserProfileActionButton ref={ref} icon={icon} {...button} />;
  }

  if ('shape' in props && props.shape === 'menu') {
    const { icon, ...button } = omit(props, 'shape');
    return <ProfileActionIcon ref={ref} icon={icon} {...button} />;
  }

  if ('shape' in props && props.shape === 'format') {
    const { icon, selected, ...button } = omit(props, 'shape');
    return (
      <TextFormatButton ref={ref} icon={icon} variant={selected ? 'active' : 'default'} {...button} />
    );
  }

  if (panelIcons.has(props.icon as ControlPanelIconName)) {
    const { icon, tone, ...button } = props as ButtonAttrs & {
      icon: ControlPanelIconName;
      tone?: ControlPanelIconTone;
    };
    return <ControlPanelIcon ref={ref} icon={icon} tone={tone} {...button} />;
  }

  const { icon, ...button } = omit(
    props as ButtonAttrs & {
      icon: CardActionIconId;
      shape?: 'bare';
    },
    'shape',
  );
  return <CardActionIconButton ref={ref} icon={icon} {...button} />;
});
