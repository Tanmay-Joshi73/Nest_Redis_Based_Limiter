import { Module,MiddlewareConsumer,NestModule} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RedisModuleModule } from './redis_module/redis_module.module';
import { RateLimitModule } from './rate-limit/rate-limit.module';
import { RedisModuleMiddleware } from './redis_module/redis_module.middleware';
import { SampleModule } from './sample/sample.module';
@Module({
  imports: [RedisModuleModule, RateLimitModule, SampleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(consumer:MiddlewareConsumer){
    consumer.apply(RedisModuleMiddleware).forRoutes('*')    
  }

}
