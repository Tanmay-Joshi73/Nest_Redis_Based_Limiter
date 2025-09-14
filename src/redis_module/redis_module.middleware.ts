import { Injectable, NestMiddleware } from '@nestjs/common';
import { RateLimitService } from 'src/rate-limit/rate-limit.service';
@Injectable()
export class RedisModuleMiddleware implements NestMiddleware {
constructor(private readonly RLService: RateLimitService){}
  use(req: any, res: any, next: () => void) {
    // console.log(req.ip)
    const Address:string=req.ip;
    this.RLService.check(Address)  /// This will send the ip address to the Check Function which will check weathe eveything is fine or not 
    next();
  }
}
