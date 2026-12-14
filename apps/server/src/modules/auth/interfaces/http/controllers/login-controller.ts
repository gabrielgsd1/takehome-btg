import { LoginUseCase } from '@/modules/auth/domain/application/use-cases/login-use-case.js'
import { Public } from '@/modules/auth/interfaces/http/decorators/public.decorator.js'
import { apiResult } from '@/shared/http/api-response.js'
import { throwFromAppError } from '@/shared/http/map-app-error-to-http.js'
import { ZodValidationPipe } from '@/shared/pipes/zod-validation-pipe.js'
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import { loginSchema, type LoginDto, type LoginResponseDto } from '@takehome-btg/schema'

@Controller('auth')
export class LoginController {
  constructor(private readonly login: LoginUseCase) { }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async handle(
    @Body(new ZodValidationPipe(loginSchema)) body: LoginDto,
  ): Promise<LoginResponseDto> {
    const result = await this.login.execute({
      email: body.email,
      password: body.password,
    })

    if (!result.success) throwFromAppError(result.error)

    return apiResult(result.result)
  }
}