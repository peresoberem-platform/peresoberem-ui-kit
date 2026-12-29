import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type ComponentPropsWithoutRef } from 'react';

import { fileFieldStyles } from '../../styles/fileField.styles';

export interface FileFieldProps extends Omit<ComponentPropsWithoutRef<'input'>,
  'type' | 'multiple' | 'value' | 'defaultValue' | 'children' | 'size'> {
  buttonLabel?: string;
}

export const FileField = forwardRef<HTMLInputElement, FileFieldProps>(function FileField(
  { placeholder = 'Your photo', buttonLabel = 'Загрузить', className, onChange, ...props }, ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);
  const [filename, setFilename] = useState('');
  useEffect(() => {
    const input = inputRef.current;
    const form = input?.form;
    if (!input || !form) return;
    function syncAfterReset() {
      // The reset event precedes the browser's default action.
      queueMicrotask(() => setFilename(input?.files?.[0]?.name ?? ''));
    }
    form.addEventListener('reset', syncAfterReset);
    return () => form.removeEventListener('reset', syncAfterReset);
  }, [props.form]);

  const styles = fileFieldStyles({ empty: !filename });
  return (
    <span className={styles.root({ className })}>
      <BaseField.Control
        {...props}
        ref={inputRef}
        type="file"
        className={styles.control()}
        onChange={(event) => {
          setFilename(event.currentTarget.files?.[0]?.name ?? '');
          onChange?.(event);
        }}
      />
      <span aria-hidden="true" className={styles.name()}>
        <span className="truncate">{filename || placeholder}</span>
      </span>
      <span aria-hidden="true" className={styles.button()}>{buttonLabel}</span>
    </span>
  );
});
