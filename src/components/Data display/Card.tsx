import { forwardRef, type HTMLAttributes } from 'react';

import { iconColorVar, type IconColor } from '../../icons/color';
import { tv } from '../../styles/tv';
import { Paper, type PaperProps } from '../Layout/Paper';
import { Stack, type StackProps } from '../Layout/Stack';

export interface CardRootProps extends PaperProps, Pick<StackProps, 'direction' | 'gap'> {
  padding?: number;
  variant?: 'filled' | 'outline' | 'elevated';
  stroke?: boolean;
  backgroundColor?: IconColor;
  color?: IconColor;
}

const surface = tv({
  base: 'flex',
  variants: {
    stroke: { true: 'border-rule border-solid border-current' },
  },
});

function cardPadding(value?: number) {
  return value === undefined ? undefined : `calc(var(--spacing) * ${Math.max(0, value)})`;
}

const Root = forwardRef<HTMLDivElement, CardRootProps>(function CardRoot(
  { variant = 'filled', stroke, backgroundColor = 'white', color = 'black', direction = 'column',
    gap = 0, padding, className, style, ...props }, ref,
) {
  return (
    <Paper {...props} ref={ref} className={surface({ stroke, className })}
      style={{
        backgroundColor: variant === 'outline' ? 'transparent' : iconColorVar[backgroundColor],
        color: iconColorVar[color],
        boxShadow: variant === 'elevated' ? undefined : 'none',
        flexDirection: direction,
        padding: cardPadding(padding),
        gap: `calc(var(--spacing) * ${Math.max(0, gap)})`,
        ...style,
      }}
    />
  );
});

export interface CardSectionProps extends Omit<StackProps, 'divider'> {
  padding?: number;
}

const Section = forwardRef<HTMLDivElement, CardSectionProps>(function CardSection(
  { padding, style, ...props }, ref,
) {
  return <Stack {...props} ref={ref} style={{ padding: cardPadding(padding), ...style }} />;
});

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  color?: IconColor;
}

const title = tv({ base: 'm-0 font-sans text-18 font-medium' });
const description = tv({ base: 'm-0 font-sans text-15' });

const Title = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { as: Heading = 'h2', color, className, style, ...props }, ref,
) {
  return <Heading {...props} ref={ref} className={title({ className })}
    style={{ color: color && iconColorVar[color], ...style }} />;
});

export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  color?: IconColor;
}

const Description = forwardRef<HTMLParagraphElement, CardDescriptionProps>(function CardDescription(
  { color, className, style, ...props }, ref,
) {
  return <p {...props} ref={ref} className={description({ className })}
    style={{ color: color && iconColorVar[color], ...style }} />;
});

export const Card = { Root, Section, Title, Description };
