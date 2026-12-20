import type { shop } from '@storeloom/config';
import type messages from '../messages/en-US.json';

// A missing or misspelled message key fails the type check.
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof shop)['locale'];
    Messages: typeof messages;
  }
}
