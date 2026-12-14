import { CreateReservationUseCase } from '@/modules/reservations/domain/reservation/application/use-cases/reservation/create-reservation-use-case.js'
import { apiResult } from '@/shared/http/api-response.js'
import { ZodValidationPipe } from '@/shared/pipes/zod-validation-pipe.js'
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import {
  createReservationSchema,
  type CreateReservationDto,
  type CreateReservationResponseDto,
} from '@takehome-btg/schema'
import { Roles } from '@/modules/auth/interfaces/http/decorators/roles.decorator.js'
import { throwFromResultError } from '../../errors/map-result-to-http.js'
import { toCreateReservationHttp } from '../../presenters/create-reservation.presenter.js'

@Controller('reservations')
export class CreateReservationController {
  constructor(private readonly createReservation: CreateReservationUseCase) { }

  @Post()
  @Roles('admin', 'agent')
  @HttpCode(HttpStatus.CREATED)
  async handle(
    @Body(new ZodValidationPipe(createReservationSchema)) body: CreateReservationDto,
  ): Promise<CreateReservationResponseDto> {
    const result = await this.createReservation.execute({
      passenger: body.passenger,
      scheduledTo: body.scheduledTo,
      slotId: body.slotId,
    })

    if (!result.success) throwFromResultError(result.error)

    return apiResult(toCreateReservationHttp(result.result))
  }
}