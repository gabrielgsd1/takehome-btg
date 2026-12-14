import type { UserRole } from '@takehome-btg/schema'

type InitUserProps = {
  name: string
  email: string
  passwordHash: string
  roles: UserRole[]
}

type UserInstanceProps = InitUserProps & {
  id: string
}

export class User {
  public readonly id: string
  public readonly name: string
  public readonly email: string
  public readonly passwordHash: string
  public readonly roles: UserRole[]

  private constructor(props: UserInstanceProps) {
    this.id = props.id
    this.name = props.name
    this.email = props.email
    this.passwordHash = props.passwordHash
    this.roles = props.roles
  }

  static init(props: InitUserProps): User {
    return new User({
      id: crypto.randomUUID(),
      ...props,
    })
  }

  static restore(props: UserInstanceProps): User {
    return new User(props)
  }

  hasWriteAccess(): boolean {
    return this.roles.includes('admin') || this.roles.includes('agent')
  }
}