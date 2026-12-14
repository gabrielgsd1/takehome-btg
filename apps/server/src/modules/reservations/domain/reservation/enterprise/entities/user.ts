type UserRole = 'agent' | 'admin' | 'viewer'

const writeAccessRoles: Array<UserRole> = ['admin', 'agent']

type InitUserProps = {
  id: string
  email: string
  name: string
  roles: Array<UserRole>
}

export class User {
  public readonly id: string
  public readonly email: string
  public readonly name: string
  public readonly roles: Set<UserRole>

  hasWriteAccess() {
    return writeAccessRoles.some(role => this.roles.has(role))
  }

  constructor(props: InitUserProps) {
    this.id = props.id
    this.name = props.name
    this.email = props.email
    this.name = props.name
  }
}