import { GuestSessionMiddleware } from './guest-session.middleware';

describe('GuestSessionMiddleware', () => {
  it('should be defined', () => {
    expect(new GuestSessionMiddleware()).toBeDefined();
  });
});
