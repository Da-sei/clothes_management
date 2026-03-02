import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { UserEntity } from '../domain/entities/usser.entity';
import { IUserCommandRepository } from '../domain/interface/user.command.interface';

@Injectable()
export class UserCommandRepository implements IUserCommandRepository {
  constructor(private readonly prisma: PrismaService) {}

  async registerUser({ user }: { user: UserEntity }): Promise<void> {
    try {
      await this.prisma.user.create({
        data: {
          name: user.name,
          email: user.email,
          password: user.password,
        },
      });
    } catch (error) {
      throw new Error(`ユーザーの登録に失敗しました: ${error as string}`);
    }
  }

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

  async updateUser({ user }: { user: UserEntity }): Promise<void> {
    try {
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          name: user.name,
          email: user.email,
          password: user.password,
        },
      });
    } catch (error) {
      throw new Error(`ユーザーの更新に失敗しました: ${error as string}`);
    }
  }

  async deleteUser({ user }: { user: UserEntity }): Promise<void> {
    try {
      await this.prisma.user.delete({
        where: { id: user.id },
      });
    } catch (error) {
      throw new Error(`ユーザーの削除に失敗しました: ${error as string}`);
    }
  }
}
