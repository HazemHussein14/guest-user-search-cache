import KeyvRedis from '@keyv/redis';
import { CacheModuleAsyncOptions } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';

export const RedisOptions: CacheModuleAsyncOptions = {
  isGlobal: true,
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    return {
      stores: [
        new KeyvRedis(config.get('REDIS_URL', 'redis://redis-server:6379')),
      ],
      ttl: config.get('CACHE_TTL', 600000), // 10 minutes
    };
  },
};
