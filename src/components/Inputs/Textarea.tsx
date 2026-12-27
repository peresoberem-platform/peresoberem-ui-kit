import { Field } from '@base-ui/react/field';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';

import { resolveFieldClassName, textControl } from '../../styles/textField.styles';

export type TextareaProps = Omit<ComponentPropsWithoutRef<'textarea'>, 'children' | 'className' | 'style'> &
  Pick<Field.Control.Props, 'className' | 'style' | 'onValueChange'>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { rows = 3, className, ...props }, ref,
) {
  return (
    <Field.Control
      // Field.Control types DOM handlers for input. The render prop supplies the textarea host.
      {...(props as Omit<Field.Control.Props, 'ref' | 'render'>)}
      ref={ref}
      render={<textarea rows={rows} />}
      className={(state) => textControl({ control: 'textarea', className: resolveFieldClassName(className, state) })}
    />
  );
});
