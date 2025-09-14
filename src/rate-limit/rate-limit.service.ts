import { Injectable,OnModuleInit,Inject } from '@nestjs/common';
import Redis from 'ioredis';
@Injectable()
export class RateLimitService {
constructor(@Inject(`REDIS_CLIENT`) private readonly RD:Redis){}
 async Check(userId:string):Promise<void>{

}
}
