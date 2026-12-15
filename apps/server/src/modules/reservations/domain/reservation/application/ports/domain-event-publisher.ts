import type { ReservationConfirmedEvent } from '../../enterprise/events/reservation-confirmed.event.js'

export interface DomainEventPublisher {
  publishReservationConfirmed(event: ReservationConfirmedEvent): void
}