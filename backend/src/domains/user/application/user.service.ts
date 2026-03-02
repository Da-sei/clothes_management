import { Inject } from '@nestjs/common';
import { IUserCommandRepository } from '../domain/interface/user.command.interface';
import { UserEntity } from '../domain/entities/usser.entity';
import { IUserQueryRepository } from '../domain/interface/user.query.interface';

export class UserService {
  constructor(
    @Inject('USER_COMMAND_REPOSITORY')
    private readonly userCommandRepository: IUserCommandRepository,
    @Inject('USER_QUERY_REPOSITORY')
    private readonly userQueryRepository: IUserQueryRepository,
  ) {}

  // ユーザーを登録する
  async registerUser({ user }: { user: UserEntity }): Promise<void> {
    await this.userCommandRepository.registerUser({ user });
  }

  // ユーザーを取得する
  async getUser({ user }: { user: UserEntity }): Promise<UserEntity> {
    return await this.userQueryRepository.getUser({ user });
  }

  // ユーザーを更新する
  async updateUser({ user }: { user: UserEntity }): Promise<void> {
    await this.userCommandRepository.updateUser({ user });
  }

  // ユーザーを削除する
  async deleteUser({ user }: { user: UserEntity }): Promise<void> {
    await this.userCommandRepository.deleteUser({ user });
  }
}
