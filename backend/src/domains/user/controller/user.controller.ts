import {
  Body,
  Get,
  Inject,
  Post,
  Put,
  Delete,
  Controller,
} from '@nestjs/common';
import { UserEntity } from '../domain/entities/usser.entity';
import { IUserQueryRepository } from '../domain/interface/user.query.interface';
import { IUserCommandRepository } from '../domain/interface/user.command.interface';

@Controller('user')
export class UserController {
  constructor(
    @Inject('USER_COMMAND_REPOSITORY')
    private readonly userCommandRepository: IUserCommandRepository,
    @Inject('USER_QUERY_REPOSITORY')
    private readonly userQueryRepository: IUserQueryRepository,
  ) {}

  // ユーザーを登録する
  @Post('register')
  async registerUser(
    @Body() body: { name: string; email: string; password: string },
  ): Promise<void> {
    await this.userCommandRepository.registerUser({
      user: UserEntity.create({
        name: body.name,
        email: body.email,
        password: body.password,
      }),
    });
  }

  // ユーザーを取得する
  @Get('get')
  async getUser(
    @Body()
    body: {
      id: number;
      name: string;
      email: string;
      password: string;
      createdAt: Date;
      updatedAt: Date;
    },
  ): Promise<UserEntity> {
    return await this.userQueryRepository.getUser({
      user: new UserEntity({
        id: body.id,
        name: body.name,
        email: body.email,
        password: body.password,
        createdAt: body.createdAt,
        updatedAt: body.updatedAt,
      }),
    });
  }

  // ユーザーを更新する
  @Put('update')
  async updateUser(
    @Body()
    body: {
      id: number;
      name: string;
      email: string;
      password: string;
      createdAt: Date;
      updatedAt: Date;
    },
  ): Promise<void> {
    await this.userCommandRepository.updateUser({
      user: new UserEntity({
        id: body.id,
        name: body.name,
        email: body.email,
        password: body.password,
        createdAt: body.createdAt,
        updatedAt: body.updatedAt,
      }),
    });
  }

  // ユーザーを削除する
  @Delete('delete')
  async deleteUser(
    @Body()
    body: {
      id: number;
      name: string;
      email: string;
      password: string;
      createdAt: Date;
      updatedAt: Date;
    },
  ): Promise<void> {
    await this.userCommandRepository.deleteUser({
      user: new UserEntity({
        id: body.id,
        name: body.name,
        email: body.email,
        password: body.password,
        createdAt: body.createdAt,
        updatedAt: body.updatedAt,
      }),
    });
  }
}
