import { Module } from '@nestjs/common'
import { CancelReservationUseCase } from './domain/reservation/application/use-cases/reservation/cancel-reservation-use-case.js'
import { CheckInReservationUseCase } from './domain/reservation/application/use-cases/reservation/checkin-reservation-use-case.js'
import { CompleteReservationUseCase } from './domain/reservation/application/use-cases/reservation/complete-reservation-use-case.js'
import { ConfirmReservationUseCase } from './domain/reservation/application/use-cases/reservation/confirm-reservation-use-case.js'
import { CreateReservationUseCase } from './domain/reservation/application/use-cases/reservation/create-reservation-use-case.js'
import { FindReservationUseCase } from './domain/reservation/application/use-cases/reservation/find-reservations-use-case.js'
import { GetReservationUseCase } from './domain/reservation/application/use-cases/reservation/get-reservation-use-case.js'
import { FindSlotsUseCase } from './domain/reservation/application/use-cases/slot/find-slots-use-case.js'
import {
  DOMAIN_EVENT_PUBLISHER,
  PASSENGER_REPO,
  RESERVATION_QUERY_REPO,
  RESERVATION_REPO,
  SLOT_REPO,
} from './infra/database/di/reservation.tokens.js'
import { LoggingDomainEventPublisher } from './infra/events/logging-domain-event-publisher.js'
import { PrismaPassengerRepository } from './infra/database/repositories/prisma-passenger-repository.js'
import { PrismaReservationQueryRepository } from './infra/database/repositories/prisma-reservation-query-repository.js'
import { PrismaReservationRepository } from './infra/database/repositories/prisma-reservation-repository.js'
import { PrismaSlotRepository } from './infra/database/repositories/prisma-slot-repository.js'
import { ReservationSeedService } from './infra/seed/reservation-seed.service.js'
import { CancelReservationController } from './interfaces/http/controllers/reservations/cancel-reservation-controller.js'
import { CheckInReservationController } from './interfaces/http/controllers/reservations/checkin-reservation-controller.js'
import { CompleteReservationController } from './interfaces/http/controllers/reservations/complete-reservation-controller.js'
import { ConfirmReservationController } from './interfaces/http/controllers/reservations/confirm-reservation-controller.js'
import { CreateReservationController } from './interfaces/http/controllers/reservations/create-reservation-controller.js'
import { GetReservationController } from './interfaces/http/controllers/reservations/get-reservation-controller.js'
import { ListReservationsController } from './interfaces/http/controllers/reservations/list-reservations-controller.js'
import { ListSlotsController } from './interfaces/http/controllers/slots/list-slots-controller.js'

@Module({
  controllers: [
    CreateReservationController,
    GetReservationController,
    ListReservationsController,
    ConfirmReservationController,
    CheckInReservationController,
    CancelReservationController,
    CompleteReservationController,
    ListSlotsController,
  ],
  providers: [
    ReservationSeedService,
    PrismaReservationRepository,
    PrismaReservationQueryRepository,
    PrismaPassengerRepository,
    PrismaSlotRepository,
    { provide: RESERVATION_REPO, useExisting: PrismaReservationRepository },
    { provide: RESERVATION_QUERY_REPO, useExisting: PrismaReservationQueryRepository },
    { provide: PASSENGER_REPO, useExisting: PrismaPassengerRepository },
    { provide: SLOT_REPO, useExisting: PrismaSlotRepository },
    LoggingDomainEventPublisher,
    { provide: DOMAIN_EVENT_PUBLISHER, useExisting: LoggingDomainEventPublisher },
    {
      provide: CreateReservationUseCase,
      useFactory: (r, s, p) => new CreateReservationUseCase(r, s, p),
      inject: [RESERVATION_REPO, SLOT_REPO, PASSENGER_REPO],
    },
    {
      provide: GetReservationUseCase,
      useFactory: (q) => new GetReservationUseCase(q),
      inject: [RESERVATION_QUERY_REPO],
    },
    {
      provide: FindReservationUseCase,
      useFactory: (q) => new FindReservationUseCase(q),
      inject: [RESERVATION_QUERY_REPO],
    },
    {
      provide: FindSlotsUseCase,
      useFactory: (s) => new FindSlotsUseCase(s),
      inject: [SLOT_REPO],
    },
    {
      provide: ConfirmReservationUseCase,
      useFactory: (r, events) => new ConfirmReservationUseCase(r, events),
      inject: [RESERVATION_REPO, DOMAIN_EVENT_PUBLISHER],
    },
    {
      provide: CancelReservationUseCase,
      useFactory: (r) => new CancelReservationUseCase(r),
      inject: [RESERVATION_REPO],
    },
    {
      provide: CheckInReservationUseCase,
      useFactory: (r) => new CheckInReservationUseCase(r),
      inject: [RESERVATION_REPO],
    },
    {
      provide: CompleteReservationUseCase,
      useFactory: (r) => new CompleteReservationUseCase(r),
      inject: [RESERVATION_REPO],
    },
  ],
})
export class ReservationModule {}