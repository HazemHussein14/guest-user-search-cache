import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { GuestSessionMiddleware } from './middleware/guest-session.middleware';

@Module({
  providers: [GuestSessionMiddleware],
})
export class GuestSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(GuestSessionMiddleware).forRoutes('search');
  }
}
