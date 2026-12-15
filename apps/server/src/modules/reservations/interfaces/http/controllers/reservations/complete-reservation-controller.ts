import { CompleteReservationUseCase } from '@/modules/reservations/domain/reservation/application/use-cases/reservation/complete-reservation-use-case.js'
import { Roles } from '@/modules/auth/interfaces/http/decorators/roles.decorator.js'
import { ZodValidationPipe } from '@/shared/pipes/zod-validation-pipe.js'
import { Controller, HttpCode, HttpStatus, Param, Post, UsePipes } from '@nestjs/common'
import { getReservationSchema, type GetReservationDto } from '@takehome-btg/schema'
import { throwFromResultError } from '../../errors/map-result-to-http.js'

@Controller('reservations')
export class CompleteReservationController {
  constructor(private readonly completeReservation: CompleteReservationUseCase) {}

  @Post(':id/complete')
  @Roles('admin', 'agent')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UsePipes(new ZodValidationPipe(getReservationSchema))
  async handle(@Param() params: GetReservationDto): Promise<void> {
    const result = await this.completeReservation.execute({ id: params.id })
    if (!result.success) throwFromResultError(result.error)
  }
}
