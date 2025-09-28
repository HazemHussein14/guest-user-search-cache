/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class GuestSessionMiddleware implements NestMiddleware {
  private readonly logger = new Logger(GuestSessionMiddleware.name);
  use(req: Request & { guestId?: string }, res: Response, next: NextFunction) {
    let guestId = req.cookies['guest_id'];
    this.logger.log(`Guest ID: ${guestId}`);

    if (!guestId) {
      guestId = uuidv4();
      res.cookie('guest_id', guestId, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
      }); //  1 day
    }

    req.guestId = guestId;
    next();
  }
}
