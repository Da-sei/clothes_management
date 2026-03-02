import { UserEntity } from '../entities/usser.entity';

export interface IUserQueryRepository {
  // ユーザーを取得する
  getUser({ user }: { user: UserEntity }): Promise<UserEntity>;
}
