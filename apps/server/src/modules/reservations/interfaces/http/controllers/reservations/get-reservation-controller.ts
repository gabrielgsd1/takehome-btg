import { GetReservationUseCase } from '@/modules/reservations/domain/reservation/application/use-cases/reservation/get-reservation-use-case.js'
import { apiResult } from '@/shared/http/api-response.js'
import { ZodValidationPipe } from '@/shared/pipes/zod-validation-pipe.js'
import { Controller, Get, Param, UsePipes } from '@nestjs/common'
import {
  getReservationSchema,
  type GetReservationDto,
  type GetReservationResponseDto,
} from '@takehome-btg/schema'
import { Roles } from '@/modules/auth/interfaces/http/decorators/roles.decorator.js'
import { throwFromResultError } from '../../errors/map-result-to-http.js'
import { toReservationListItemHttp } from '../../presenters/reservation-list-item.presenter.js'

@Controller('reservations')
export class GetReservationController {
  constructor(private readonly getReservation: GetReservationUseCase) { }

  @Get(':id')
  @Roles('admin', 'agent', 'viewer')
  @UsePipes(new ZodValidationPipe(getReservationSchema))
  async get(@Param() params: GetReservationDto): Promise<GetReservationResponseDto> {
    const result = await this.getReservation.execute({ id: params.id })

    if (!result.success) throwFromResultError(result.error)

    return apiResult(toReservationListItemHttp(result.result))
  }
}