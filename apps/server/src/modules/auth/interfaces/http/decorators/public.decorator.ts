import { SetMetadata } from '@nestjs/common'
import { IS_PUBLIC_KEY } from '@/shared/auth/auth-metadata.js'

export const Public = () => SetMetadata(IS_PUBLIC_KEY, true)