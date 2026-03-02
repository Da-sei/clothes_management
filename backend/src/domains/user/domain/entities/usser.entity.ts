export class UserEntity {
  public readonly id: number;
  public readonly name: string;
  public readonly email: string;
  public readonly password: string;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor({
    id,
    name,
    email,
    password,
    createdAt,
    updatedAt,
  }: {
    id: number;
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static create({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }): UserEntity {
    return new UserEntity({
      id: 0,
      name,
      email,
      password,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  get(): UserEntity {
    return new UserEntity({ ...this });
  }

  update({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }): UserEntity {
    return new UserEntity({ ...this, name, email, password });
  }

  delete(): UserEntity {
    return new UserEntity({
      ...this,
      id: null,
      name: null,
      email: null,
      password: null,
      createdAt: null,
      updatedAt: null,
    });
  }
}
