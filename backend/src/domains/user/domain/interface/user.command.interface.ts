import { UserEntity } from '../entities/usser.entity';

export interface IUserCommandRepository {
  // ユーザーを登録する
  registerUser({ user }: { user: UserEntity }): Promise<void>;

  // ユーザーを更新する
  updateUser({ user }: { user: UserEntity }): Promise<void>;

  // ユーザーを削除する
  deleteUser({ user }: { user: UserEntity }): Promise<void>;
}
