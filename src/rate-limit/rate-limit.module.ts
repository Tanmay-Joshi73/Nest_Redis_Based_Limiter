import { Module } from '@nestjs/common';
import { RateLimitService } from './rate-limit.service';
import { RateLimitController } from './rate-limit.controller';
import { RedisModuleModule } from 'src/redis_module/redis_module.module';
import { Global } from '@nestjs/common';
@Global()
@Module({
  imports: [RedisModuleModule, RateLimitModule,],
  providers: [RateLimitService],
  controllers: [RateLimitController],
  exports:[RateLimitService]
})
export class RateLimitModule {}
