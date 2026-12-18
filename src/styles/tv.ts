import { createTV } from 'tailwind-variants/config';

export const tv = createTV({
  twMergeConfig: {
    extend: {
      classGroups: {
        'font-size': [{ text: ['12', '15', '18', '24', '36'] }],
      },
    },
    override: {
      conflictingClassGroups: {
        'font-size': [],
      },
    },
  },
});
