import { Injectable, NestMiddleware } from '@nestjs/common';
import { RateLimitService } from 'src/rate-limit/rate-limit.service';
@Injectable()
export class RedisModuleMiddleware implements NestMiddleware {
  private readonly RLService:RateLimitService;
  use(req: any, res: any, next: () => void) {
    console.log(req)
    next();
  }
}
