import { ConfirmReservationUseCase } from '@/modules/reservations/domain/reservation/application/use-cases/reservation/confirm-reservation-use-case.js'
import { ZodValidationPipe } from '@/shared/pipes/zod-validation-pipe.js'
import { Controller, HttpCode, HttpStatus, Param, Post, UsePipes } from '@nestjs/common'
import { getReservationSchema, type GetReservationDto } from '@takehome-btg/schema'
import { Roles } from '@/modules/auth/interfaces/http/decorators/roles.decorator.js'
import { throwFromResultError } from '../../errors/map-result-to-http.js'

@Controller('reservations')
export class ConfirmReservationController {
  constructor(private readonly confirmReservation: ConfirmReservationUseCase) { }

  @Post(':id/confirm')
  @Roles('admin', 'agent')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UsePipes(new ZodValidationPipe(getReservationSchema))
  async handle(@Param() params: GetReservationDto): Promise<void> {
    const result = await this.confirmReservation.execute({ id: params.id })
    if (!result.success) return throwFromResultError(result.error)

    return result.result
  }
}