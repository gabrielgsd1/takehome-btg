import { FindSlotsUseCase } from '@/modules/reservations/domain/reservation/application/use-cases/slot/find-slots-use-case.js'
import { Roles } from '@/modules/auth/interfaces/http/decorators/roles.decorator.js'
import { apiResult } from '@/shared/http/api-response.js'
import { Controller, Get } from '@nestjs/common'
import type { ListSlotsResponseDto } from '@takehome-btg/schema'
import { throwFromResultError } from '../../errors/map-result-to-http.js'
import { toSlotHttp } from '../../presenters/slot.presenter.js'

@Controller('slots')
export class ListSlotsController {
  constructor(private readonly findSlots: FindSlotsUseCase) {}

  @Get()
  @Roles('admin', 'agent', 'viewer')
  async handle(): Promise<ListSlotsResponseDto> {
    const result = await this.findSlots.execute()
    if (!result.success) throwFromResultError(result.error)
    return apiResult(result.result.map(toSlotHttp))
  }
}
