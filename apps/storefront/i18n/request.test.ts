import { shop } from '@storeloom/config';
import { describe, expect, it, vi } from 'vitest';
import messages from '../messages/en-US.json';
import requestConfig from './request';

// Vitest loads next-intl's client build, which refuses this helper; on the server it returns its
// argument unchanged, so the test does the same.
vi.mock('next-intl/server', () => ({ getRequestConfig: <T>(create: T) => create }));

describe('request config', () => {
  it("gives every page the shop's locale and the English messages", async () => {
    const config = await requestConfig({
      requestLocale: Promise.resolve(undefined),
      locale: undefined,
    });

    expect(config.locale).toBe(shop.locale);
    expect(config.messages).toEqual(messages);
  });
});
