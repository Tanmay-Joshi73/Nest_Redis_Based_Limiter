import { Injectable, Inject, ForbiddenException } from '@nestjs/common';
import Redis from 'ioredis';
import { Global } from '@nestjs/common';
@Global()
@Injectable()
export class RateLimitService {
  private readonly LIMIT = 10;
  private readonly WINDOW = 60; // seconds

  constructor(@Inject('REDIS_CLIENT') private readonly RD: Redis) {}

  async check(userId: string): Promise<void> {
    const count = await this.RD.incr(userId);

    if (count === 1) {
      // First request → set TTL
      await this.RD.expire(userId, this.WINDOW);
    }

    if (count > this.LIMIT) {
      const ttl = await this.RD.ttl(userId);
      throw new ForbiddenException(
        `⛔ Rate limit exceeded. Try again in ${ttl} seconds.`,
      );
    }
  }
}
