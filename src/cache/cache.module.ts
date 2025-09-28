import { Module } from '@nestjs/common';
import { RedisCacheService } from './services/redis-cache.service';

@Module({
  imports: [],
  providers: [RedisCacheService],
  exports: [RedisCacheService],
})
export class CacheModule {}
