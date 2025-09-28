import {
  Controller,
  Get,
  Query,
  Req,
  BadRequestException,
} from '@nestjs/common';
import { SearchService } from '../services/search.service';
import { SearchCriteriaDto } from '../dto/search-criteria.dto';
import { Request } from 'express';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('flights')
  searchFlights(
    @Query() criteria: SearchCriteriaDto,
    @Req() req: Request & { guestId?: string },
  ) {
    const guestId = req.guestId;
    if (!guestId) {
      throw new BadRequestException('Guest ID not found.');
    }
    return this.searchService.searchFlights(guestId, criteria);
  }

  @Get('hotels')
  searchHotels(
    @Query() criteria: SearchCriteriaDto,
    @Req() req: Request & { guestId?: string },
  ) {
    const guestId = req.guestId;
    if (!guestId) {
      throw new BadRequestException('Guest ID not found.');
    }
    return this.searchService.searchHotels(guestId, criteria);
  }
}
