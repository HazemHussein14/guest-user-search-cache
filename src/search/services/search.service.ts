import { Injectable, Logger } from '@nestjs/common';
import { RedisCacheService } from '../../cache/services/redis-cache.service';
import { SearchCriteriaDto } from '../dto/search-criteria.dto';
import * as crypto from 'crypto';

@Injectable()
export class SearchService {
  private readonly logger = new Logger(SearchService.name);
  private readonly flights = [
    { id: 1, from: 'JFK', to: 'LAX', date: '2025-10-15', price: 300 },
    { id: 2, from: 'JFK', to: 'LAX', date: '2025-10-16', price: 350 },
    { id: 3, from: 'ORD', to: 'MIA', date: '2025-10-15', price: 250 },
  ];

  private readonly hotels = [
    { id: 1, city: 'LAX', stars: 4, price: 200 },
    { id: 2, city: 'LAX', stars: 5, price: 400 },
    { id: 3, city: 'MIA', stars: 3, price: 150 },
  ];

  constructor(private readonly cacheService: RedisCacheService) {}

  async searchFlights(
    guestId: string,
    criteria: SearchCriteriaDto,
  ): Promise<any> {
    this.logger.log(
      `Search for flights with criteria: ${JSON.stringify(criteria)}`,
    );
    const cacheKey = this.getCacheKey(guestId, criteria);
    const cachedResult = await this.cacheService.get(cacheKey);

    if (cachedResult) {
      this.logger.log(`Cache hit for key: ${cacheKey}`);
      return cachedResult;
    }

    this.logger.log(`Cache miss for key: ${cacheKey}`);
    const results = this.flights.filter((flight) => {
      return (
        (!criteria.origin || flight.from === criteria.origin) &&
        (!criteria.destination || flight.to === criteria.destination) &&
        (!criteria.date || flight.date === criteria.date) &&
        (!criteria.maxPrice || flight.price <= criteria.maxPrice)
      );
    });

    await this.cacheService.set(cacheKey, results);
    return results;
  }

  async searchHotels(
    guestId: string,
    criteria: SearchCriteriaDto,
  ): Promise<any> {
    const cacheKey = this.getCacheKey(guestId, criteria);
    const cachedResult = await this.cacheService.get(cacheKey);

    if (cachedResult) {
      this.logger.log(`Cache hit for key: ${cacheKey}`);
      return cachedResult;
    }

    this.logger.log(`Cache miss for key: ${cacheKey}`);
    const results = this.hotels.filter((hotel) => {
      return (
        (!criteria.destination || hotel.city === criteria.destination) &&
        (!criteria.stars || hotel.stars >= criteria.stars) &&
        (!criteria.maxPrice || hotel.price <= criteria.maxPrice)
      );
    });

    await this.cacheService.set(cacheKey, results);
    return results;
  }

  private getCacheKey(guestId: string, criteria: SearchCriteriaDto): string {
    const criteriaString = JSON.stringify(criteria);
    const hash = crypto
      .createHash('sha256')
      .update(criteriaString)
      .digest('hex');
    return `${guestId}:${hash}`;
  }
}
