import { CacheModule } from '../cache/cache.module';
import { Module } from '@nestjs/common';
import { SearchService } from './services/search.service';
import { SearchController } from './controllers/search.controller';

@Module({
  imports: [CacheModule],
  providers: [SearchService],
  controllers: [SearchController],
})
export class SearchModule {}
