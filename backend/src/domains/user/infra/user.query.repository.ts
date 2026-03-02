import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { IUserQueryRepository } from '../domain/interface/user.query.interface';
import { UserEntity } from '../domain/entities/usser.entity';

@Injectable()
export class UserQueryRepository implements IUserQueryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getUser({ user }: { user: UserEntity }): Promise<UserEntity> {
    try {
      const row = await this.prisma.user.findUniqueOrThrow({
        where: { id: user.id },
      });
      return new UserEntity({
        id: row.id,
        name: row.name,
        email: row.email,
        password: row.password,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      });
    } catch (error) {
      throw new Error(`ユーザーの取得に失敗しました: ${error as string}`);
    }
  }
}
