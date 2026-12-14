import { User } from "@/modules/reservations/domain/reservation/enterprise/entities/user.js";
import { ResultPromise } from "@/shared/types/result.js";

export interface IUserRepository {
  getById(id: string): ResultPromise<User>
}