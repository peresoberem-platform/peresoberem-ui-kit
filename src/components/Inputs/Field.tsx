import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef } from 'react';

import {
  fieldDescription,
  fieldError,
  fieldLabel,
  fieldRoot,
  resolveFieldClassName,
  textControl,
} from '../../styles/textField.styles';

export type FieldProps = Omit<BaseField.Control.Props, 'ref' | 'render' | 'type'>;
export type FieldRootProps = Omit<BaseField.Root.Props, 'ref'>;
export type FieldLabelProps = Omit<BaseField.Label.Props, 'ref'>;
export type FieldDescriptionProps = Omit<BaseField.Description.Props, 'ref'>;
export type FieldErrorProps = Omit<BaseField.Error.Props, 'ref'>;

const FieldControl = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { className, ...props }, ref,
) {
  return (
    <BaseField.Control
      {...props}
      ref={ref}
      type="text"
      className={(state) => textControl({ control: 'input', className: resolveFieldClassName(className, state) })}
    />
  );
});

const Root = forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  { className, ...props }, ref,
) {
  return (
    <BaseField.Root
      {...props}
      ref={ref}
      className={(state) => fieldRoot({ className: resolveFieldClassName(className, state) })}
    />
  );
});

const Label = forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { className, ...props }, ref,
) {
  return (
    <BaseField.Label
      {...props}
      ref={ref}
      className={(state) => fieldLabel({ className: resolveFieldClassName(className, state) })}
    />
  );
});

const Description = forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  function FieldDescription({ className, ...props }, ref) {
    return (
      <BaseField.Description
        {...props}
        ref={ref}
        className={(state) => fieldDescription({ className: resolveFieldClassName(className, state) })}
      />
    );
  },
);

const Error = forwardRef<HTMLDivElement, FieldErrorProps>(function FieldError(
  { className, ...props }, ref,
) {
  return (
    <BaseField.Error
      {...props}
      ref={ref}
      className={(state) => fieldError({ className: resolveFieldClassName(className, state) })}
    />
  );
});

export const Field = Object.assign(FieldControl, { Root, Label, Description, Error });
