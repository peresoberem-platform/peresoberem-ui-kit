import { createTV } from 'tailwind-variants/config';

export const tv = createTV({
  twMergeConfig: {
    extend: {
      classGroups: {
        'font-size': [{ text: ['10', '12', '15', '18', '24', '36'] }],
        'border-w': [{ border: ['rule'] }],
      },
    },
    override: {
      conflictingClassGroups: {
        'font-size': [],
      },
    },
  },
});
