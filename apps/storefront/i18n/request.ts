import { shop } from '@storeloom/config';
import { getRequestConfig } from 'next-intl/server';
import messages from '../messages/en-US.json';

// One language and no locale in the URL for now (D-030), so every request gets the shop's locale.
export default getRequestConfig(() => Promise.resolve({ locale: shop.locale, messages }));
