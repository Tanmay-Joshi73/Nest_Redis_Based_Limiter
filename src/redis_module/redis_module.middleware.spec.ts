import { RedisModuleMiddleware } from './redis_module.middleware';

describe('RedisModuleMiddleware', () => {
  it('should be defined', () => {
    expect(new RedisModuleMiddleware()).toBeDefined();
  });
});
