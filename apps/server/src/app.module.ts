import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './modules/auth/auth.module.js';
import { JwtAuthGuard } from './modules/auth/interfaces/http/guards/jwt-auth.guard.js';
import { RolesGuard } from './modules/auth/interfaces/http/guards/roles.guard.js';
import { ReservationModule } from './modules/reservations/reservation.module.js';

@Module({
  imports: [AuthModule, ReservationModule],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule { }
