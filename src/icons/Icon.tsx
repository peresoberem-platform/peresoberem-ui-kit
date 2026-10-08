import type { ComponentType, SVGProps } from 'react';

import {
  IconArrowBack30PxLine, IconArrowBack30PxStroke, IconArrowBack40PxLine, IconArrowBack40PxStroke,
  IconArrowDown20PxStroke, IconArrowDown20x10PxColor, IconArrowDown20x10PxFull, IconArrowDown20x10PxLine, IconArrowDown30PxFull,
  IconArrowLeft10x20PxColor, IconArrowLeft10x20PxFull, IconArrowLeft10x20PxLine, IconArrowLeft20PxStroke, IconArrowLeft30PxFull,
  IconArrowRight10x20PxColor, IconArrowRight10x20PxFull, IconArrowRight10x20PxLine, IconArrowRight20PxStroke, IconArrowRight30PxFull,
  IconArrowUp20PxStroke, IconArrowUp20x10PxColor, IconArrowUp20x10PxFull, IconArrowUp20x10PxLine, IconArrowUp30PxFull,
  IconBold20PxLine, IconBold40PxLine,
  IconBullit20PxLine, IconBullit40PxLine,
  IconChoose20PxStroke,
  IconClose20PxFull, IconClose20PxLine, IconClose40PxFull, IconClose40PxLine,
  IconComments20PxLine,
  IconKnock20PxLine,
  IconCreate20PxLine, IconCreate40PxLine, IconCreate40PxStroke,
  IconCutPoint10PxFull,
  IconDislike20PxLine,
  IconDoublelike20PxLine,
  IconEdit20PxLine,
  IconExpert20PxLine, IconExpert40PxLine,
  IconFavorite20PxColor, IconFavorite20PxLine,
  IconFiltrs20PxLine, IconFiltrs40PxLine,
  IconFollowers20PxLine, IconFollowers40PxLine,
  IconHamburger20PxLine, IconHamburger40PxLine, IconHamburger40PxStroke,
  IconInstruction20PxLine,
  IconItalic20PxLine, IconItalic40PxLine,
  IconLike20PxLine,
  IconLink20PxLine, IconLink40PxLine,
  IconList20PxLine, IconList40PxLine,
  IconLogOut20PxLine, IconLogOut40PxLine,
  IconNoVisibly20PxLine, IconNoVisibly40PxLine,
  IconNotification20PxFull, IconNotification40PxFull, IconNotification40PxLine, IconNotification40PxStroke,
  IconOffline20PxLine,
  IconOnline20PxLine,
  IconPlus20PxFull, IconPlus20PxStroke, IconPlus40PxFull, IconPlus40PxStroke, IconPlus80PxFull, IconPlus80PxStroke,
  IconProfile20PxLine, IconProfile40PxLine,
  IconQue20PxStroke, IconQue40PxLine, IconQue40PxStroke,
  IconRollUp20PxLine, IconRollUp40PxLine, IconRollUp40PxStroke,
  IconSeach20PxLine, IconSeach40PxLine, IconSeach40PxStroke,
  IconSetting20PxLine, IconSetting40PxLine,
  IconTipsOff20PxLine,
  IconTipsOn20PxColor, IconTipsOn20PxLine,
  IconTitle20PxLine,
  IconVisibly20PxLine, IconVisibly40PxLine,
  IconChevronUp30x20PxColor, IconChevronDown30x20PxColor, IconChevronUp50x30PxFull,
  IconLogo,
} from './generated';

// ─── types ────────────────────────────────────────────────────────────────────

export type IconSize = number | [number, number];
export type IconVariant = 'line' | 'stroke' | 'full' | 'color';

export type IconComponentProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & {
  size?: IconSize;
  variant?: IconVariant;
  width?: number | string;
  height?: number | string;
};

// ─── internals ────────────────────────────────────────────────────────────────

type SvgC = ComponentType<SVGProps<SVGSVGElement>>;
type Entry = { Svg: SvgC; w: number; h: number };
type IconMap = Record<string, Entry>;

function e(Svg: SvgC, w: number, h = w): Entry {
  return { Svg, w, h };
}

function toSizeStr(size: IconSize): string {
  return Array.isArray(size) ? `${size[0]}x${size[1]}` : `${size}`;
}

const warned = new Set<string>();

/**
 * Промах по размеру или начертанию раньше проходил незаметно: подставлялась
 * запись по умолчанию, то есть другой глиф и другие габариты, без единого
 * признака в типах. Предупреждаем один раз на сочетание и только в деве —
 * в собранный пакет это не попадает.
 */
function warnMiss(map: IconMap, defaultKey: string, requested: string): void {
  if (!import.meta.env.DEV) return;

  const name = (map[defaultKey]?.Svg as { displayName?: string })?.displayName ?? 'Icon';
  const seen = `${name}:${requested}`;

  if (warned.has(seen)) return;

  warned.add(seen);

  console.warn(
    `[ui-kit] ${name}: нет сочетания "${requested}". ` +
      `Есть: ${Object.keys(map).join(', ')}. ` +
      `Отрисован "${defaultKey}" — размер не совпадёт с запрошенным.`,
  );
}

function findEntry(map: IconMap, defaultKey: string, size?: IconSize, variant?: IconVariant): Entry {
  if (size != null && variant != null) {
    const key = `${toSizeStr(size)}-${variant}`;
    const hit = map[key];

    if (hit) return hit;

    warnMiss(map, defaultKey, key);

    return map[defaultKey];
  }
  if (size != null) {
    const s = toSizeStr(size);
    const hit = Object.entries(map).find(([k]) => k.startsWith(`${s}-`))?.[1];

    if (hit) return hit;

    warnMiss(map, defaultKey, `${s}-*`);

    return map[defaultKey];
  }
  if (variant != null) {
    const hit = Object.entries(map).find(([k]) => k.endsWith(`-${variant}`))?.[1];

    if (hit) return hit;

    warnMiss(map, defaultKey, `*-${variant}`);

    return map[defaultKey];
  }
  return map[defaultKey];
}

function makeIcon(map: IconMap, defaultKey: string) {
  return function IconComponent({ size, variant, width, height, ...rest }: IconComponentProps) {
    const { Svg, w: nw, h: nh } = findEntry(map, defaultKey, size, variant);
    return <Svg width={width ?? nw} height={height ?? nh} focusable={false} {...rest} />;
  };
}

const ArrowDownIcon = makeIcon({
  '20-stroke':   e(IconArrowDown20PxStroke,   20),
  '20x10-color': e(IconArrowDown20x10PxColor, 20, 10),
  '20x10-full':  e(IconArrowDown20x10PxFull,  20, 10),
  '20x10-line':  e(IconArrowDown20x10PxLine,  20, 10),
  '30-full':     e(IconArrowDown30PxFull,     30),
}, '30-full');

const ArrowLeftIcon = makeIcon({
  '10x20-color': e(IconArrowLeft10x20PxColor, 10, 20),
  '10x20-full':  e(IconArrowLeft10x20PxFull,  10, 20),
  '10x20-line':  e(IconArrowLeft10x20PxLine,  10, 20),
  '20-stroke':   e(IconArrowLeft20PxStroke,   20),
  '30-full':     e(IconArrowLeft30PxFull,     30),
}, '30-full');

const ArrowRightIcon = makeIcon({
  '10x20-color': e(IconArrowRight10x20PxColor, 10, 20),
  '10x20-full':  e(IconArrowRight10x20PxFull,  10, 20),
  '10x20-line':  e(IconArrowRight10x20PxLine,  10, 20),
  '20-stroke':   e(IconArrowRight20PxStroke,   20),
  '30-full':     e(IconArrowRight30PxFull,     30),
}, '30-full');

const ArrowUpIcon = makeIcon({
  '20-stroke':   e(IconArrowUp20PxStroke,   20),
  '20x10-color': e(IconArrowUp20x10PxColor, 20, 10),
  '20x10-full':  e(IconArrowUp20x10PxFull,  20, 10),
  '20x10-line':  e(IconArrowUp20x10PxLine,  20, 10),
  '30-full':     e(IconArrowUp30PxFull,     30),
}, '30-full');

export type ArrowDirection = 'up' | 'down' | 'left' | 'right';

const arrowByDirection: Record<ArrowDirection, ReturnType<typeof makeIcon>> = {
  up: ArrowUpIcon,
  down: ArrowDownIcon,
  left: ArrowLeftIcon,
  right: ArrowRightIcon,
};

export type ArrowIconProps = IconComponentProps & {
  /** Направление отдельным пропом вместо четырёх разных имён иконки */
  direction?: ArrowDirection;
};

// ─── Icon namespace ───────────────────────────────────────────────────────────

export const Icon = {
  ArrowBack: makeIcon({
    '30-line':   e(IconArrowBack30PxLine,   30),
    '30-stroke': e(IconArrowBack30PxStroke, 30),
    '40-line':   e(IconArrowBack40PxLine,   40),
    '40-stroke': e(IconArrowBack40PxStroke, 40),
  }, '30-line'),

  Arrow: ({ direction = 'down', ...rest }: ArrowIconProps) => {
    const ArrowIcon = arrowByDirection[direction];

    return <ArrowIcon {...rest} />;
  },

  ArrowDown: ArrowDownIcon,

  ArrowLeft: ArrowLeftIcon,

  ArrowRight: ArrowRightIcon,

  ArrowUp: ArrowUpIcon,

  Bold: makeIcon({
    '20-line': e(IconBold20PxLine, 20),
    '40-line': e(IconBold40PxLine, 40),
  }, '40-line'),

  Bullit: makeIcon({
    '20-line': e(IconBullit20PxLine, 20),
    '40-line': e(IconBullit40PxLine, 40),
  }, '40-line'),

  Choose: makeIcon({
    '20-stroke': e(IconChoose20PxStroke, 20),
  }, '20-stroke'),

  Close: makeIcon({
    '20-full': e(IconClose20PxFull, 20),
    '20-line': e(IconClose20PxLine, 20),
    '40-full': e(IconClose40PxFull, 40),
    '40-line': e(IconClose40PxLine, 40),
  }, '40-line'),

  Comments: makeIcon({
    '20-line': e(IconComments20PxLine, 20),
  }, '20-line'),

  Create: makeIcon({
    '20-line':   e(IconCreate20PxLine,   20),
    '40-line':   e(IconCreate40PxLine,   40),
    '40-stroke': e(IconCreate40PxStroke, 40),
  }, '40-line'),

  CutPoint: makeIcon({
    '10-full': e(IconCutPoint10PxFull, 10),
  }, '10-full'),

  Dislike: makeIcon({
    '20-line': e(IconDislike20PxLine, 20),
  }, '20-line'),

  Doublelike: makeIcon({
    '20-line': e(IconDoublelike20PxLine, 20),
  }, '20-line'),

  Edit: makeIcon({
    '20-line': e(IconEdit20PxLine, 20),
  }, '20-line'),

  Expert: makeIcon({
    '20-line': e(IconExpert20PxLine, 20),
    '40-line': e(IconExpert40PxLine, 40),
  }, '40-line'),

  Favorite: makeIcon({
    '20-color': e(IconFavorite20PxColor, 20),
    '20-line':  e(IconFavorite20PxLine,  20),
  }, '20-line'),

  Filtrs: makeIcon({
    '20-line': e(IconFiltrs20PxLine, 20),
    '40-line': e(IconFiltrs40PxLine, 40),
  }, '40-line'),

  Followers: makeIcon({
    '20-line': e(IconFollowers20PxLine, 20),
    '40-line': e(IconFollowers40PxLine, 40),
  }, '40-line'),

  Hamburger: makeIcon({
    '20-line':   e(IconHamburger20PxLine,   20),
    '40-line':   e(IconHamburger40PxLine,   40),
    '40-stroke': e(IconHamburger40PxStroke, 40),
  }, '40-line'),

  Instruction: makeIcon({
    '20-line': e(IconInstruction20PxLine, 20),
  }, '20-line'),

  Italic: makeIcon({
    '20-line': e(IconItalic20PxLine, 20),
    '40-line': e(IconItalic40PxLine, 40),
  }, '40-line'),

  Knock: makeIcon({
    '20-line': e(IconKnock20PxLine, 20),
  }, '20-line'),

  Like: makeIcon({
    '20-line': e(IconLike20PxLine, 20),
  }, '20-line'),

  Link: makeIcon({
    '20-line': e(IconLink20PxLine, 20),
    '40-line': e(IconLink40PxLine, 40),
  }, '40-line'),

  List: makeIcon({
    '20-line': e(IconList20PxLine, 20),
    '40-line': e(IconList40PxLine, 40),
  }, '40-line'),

  LogOut: makeIcon({
    '20-line': e(IconLogOut20PxLine, 20),
    '40-line': e(IconLogOut40PxLine, 40),
  }, '40-line'),

  NoVisibly: makeIcon({
    '20-line': e(IconNoVisibly20PxLine, 20),
    '40-line': e(IconNoVisibly40PxLine, 40),
  }, '40-line'),

  Notification: makeIcon({
    '20-full':   e(IconNotification20PxFull,   20),
    '40-full':   e(IconNotification40PxFull,   40),
    '40-line':   e(IconNotification40PxLine,   40),
    '40-stroke': e(IconNotification40PxStroke, 40),
  }, '40-line'),

  Offline: makeIcon({ '20-line': e(IconOffline20PxLine, 20) }, '20-line'),
  Online:  makeIcon({ '20-line': e(IconOnline20PxLine,  20) }, '20-line'),

  Plus: makeIcon({
    '20-full':   e(IconPlus20PxFull,   20),
    '20-stroke': e(IconPlus20PxStroke, 20),
    '40-full':   e(IconPlus40PxFull,   40),
    '40-stroke': e(IconPlus40PxStroke, 40),
    '80-full':   e(IconPlus80PxFull,   80),
    '80-stroke': e(IconPlus80PxStroke, 80),
  }, '40-full'),

  Profile: makeIcon({
    '20-line': e(IconProfile20PxLine, 20),
    '40-line': e(IconProfile40PxLine, 40),
  }, '40-line'),

  Que: makeIcon({
    '20-stroke': e(IconQue20PxStroke, 20),
    '40-line':   e(IconQue40PxLine,   40),
    '40-stroke': e(IconQue40PxStroke, 40),
  }, '40-line'),

  RollUp: makeIcon({
    '20-line':   e(IconRollUp20PxLine,   20),
    '40-line':   e(IconRollUp40PxLine,   40),
    '40-stroke': e(IconRollUp40PxStroke, 40),
  }, '40-line'),

  Search: makeIcon({
    '20-line':   e(IconSeach20PxLine,   20),
    '40-line':   e(IconSeach40PxLine,   40),
    '40-stroke': e(IconSeach40PxStroke, 40),
  }, '40-line'),

  Setting: makeIcon({
    '20-line': e(IconSetting20PxLine, 20),
    '40-line': e(IconSetting40PxLine, 40),
  }, '40-line'),

  TipsOff: makeIcon({ '20-line':  e(IconTipsOff20PxLine,  20) }, '20-line'),

  TipsOn: makeIcon({
    '20-color': e(IconTipsOn20PxColor, 20),
    '20-line':  e(IconTipsOn20PxLine,  20),
  }, '20-color'),

  Title:   makeIcon({ '20-line': e(IconTitle20PxLine,   20) }, '20-line'),

  Visibly: makeIcon({
    '20-line': e(IconVisibly20PxLine, 20),
    '40-line': e(IconVisibly40PxLine, 40),
  }, '40-line'),

  ChevronUp: makeIcon({
    '30x20-color': e(IconChevronUp30x20PxColor, 30, 20),
    '50x30-full':  e(IconChevronUp50x30PxFull,  50, 30),
  }, '30x20-color'),
  ChevronDown: makeIcon({ '30x20-color': e(IconChevronDown30x20PxColor, 30, 20) }, '30x20-color'),

  Logo: makeIcon({ '45x40': e(IconLogo, 45, 40) }, '45x40'),
};
