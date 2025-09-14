import { Module,Global } from '@nestjs/common';
import { RedisModuleService } from './redis_module.service';
import Redis from 'ioredis'
Global()  //This allow another module to use this module everywhere without importing again and again
@Module({
  providers: [
    {
      provide: 'REDIS_CLIENT',
      useFactory: () => {
        return new Redis({
          host: '127.0.0.1',
          port: 6379,
        });
      },
    },
    RedisModuleService,
  ],
  exports: ['REDIS_CLIENT'],
})
export class RedisModuleModule {}
