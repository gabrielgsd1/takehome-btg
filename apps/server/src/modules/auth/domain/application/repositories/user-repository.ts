import type { User } from '../../enterprise/entities/user.js'

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>
  count(): Promise<number>
  save(user: User): Promise<void>
}