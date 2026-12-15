import { FindReservationUseCase } from '@/modules/reservations/domain/reservation/application/use-cases/reservation/find-reservations-use-case.js'
import { apiPaginatedResult } from '@/shared/http/api-response.js'
import { ZodValidationPipe } from '@/shared/pipes/zod-validation-pipe.js'
import { Controller, Get, Query, UsePipes } from '@nestjs/common'
import { listReservationsSchema, type ListReservationsDto, type ListReservationsResponseDto } from '@takehome-btg/schema'
import { Roles } from '@/modules/auth/interfaces/http/decorators/roles.decorator.js'
import { throwFromResultError } from '../../errors/map-result-to-http.js'
import { toReservationListItemHttp } from '../../presenters/reservation-list-item.presenter.js'

@Controller('reservations')
export class ListReservationsController {
  constructor(private readonly findReservations: FindReservationUseCase) { }

  @Get()
  @Roles('admin', 'agent', 'viewer')
  @UsePipes(new ZodValidationPipe(listReservationsSchema))
  async handle(@Query() query: ListReservationsDto): Promise<ListReservationsResponseDto> {
    const result = await this.findReservations.execute({
      page: query.page,
      limit: query.perPage,
      slotId: query.slotId,
      fromDate: query.fromDate,
      toDate: query.toDate,
      status: query.status,
    })

    if (!result.success) throwFromResultError(result.error)

    return apiPaginatedResult({
      ...result.result,
      items: result.result.items.map(toReservationListItemHttp),
    })
  }
}