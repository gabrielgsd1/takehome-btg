import { Injectable, Logger } from '@nestjs/common'
import type { DomainEventPublisher } from '../../domain/reservation/application/ports/domain-event-publisher.js'
import type { ReservationConfirmedEvent } from '../../domain/reservation/enterprise/events/reservation-confirmed.event.js'

@Injectable()
export class LoggingDomainEventPublisher implements DomainEventPublisher {
  private readonly logger = new Logger(LoggingDomainEventPublisher.name)

  publishReservationConfirmed(event: ReservationConfirmedEvent): void {
    this.logger.log({
      event: event.name,
      reservationId: event.reservationId,
      slotId: event.slotId,
      scheduledTo: event.scheduledTo.toISOString(),
      occurredAt: event.occurredAt.toISOString(),
    })
  }
}