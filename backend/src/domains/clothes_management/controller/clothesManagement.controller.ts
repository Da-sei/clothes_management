import {
  Body,
  Get,
  Inject,
  Post,
  Put,
  Delete,
  Controller,
} from '@nestjs/common';
import { IClothesManagementCommandRepository } from '../domain/interfaces/clothesManagement.command.interface';
import { ClothesManagementEntity } from '../domain/entities/clothes-management.entity';
import { IClothesManagementQueryRepository } from '../domain/interfaces/clothesManagement.query.interface';

@Controller('clothes-management')
export class ClothesManagementController {
  constructor(
    @Inject('CLOTHES_MANAGEMENT_COMMAND_REPOSITORY')
    private readonly clothesManagementCommandRepository: IClothesManagementCommandRepository,
    @Inject('CLOTHES_MANAGEMENT_QUERY_REPOSITORY')
    private readonly clothesManagementQueryRepository: IClothesManagementQueryRepository,
  ) {}

  // 服の登録
  @Post('register')
  async registerClothes(
    @Body()
    body: {
      name: string;
      tag: string;
      details: string;
      registeredAt: Date;
      updatedAt: Date;
    },
  ): Promise<void> {
    await this.clothesManagementCommandRepository.registerClothes({
      clothes: ClothesManagementEntity.create({
        name: body.name,
        tag: body.tag,
        details: body.details,
        registeredAt: body.registeredAt,
        updatedAt: body.updatedAt,
      }),
    });
  }

  // 服の取得
  @Get('get')
  async getClothes(
    @Body()
    body: {
      id: number;
      name: string;
      tag: string;
      details: string;
      registeredAt: Date;
      updatedAt: Date;
    },
  ): Promise<ClothesManagementEntity> {
    return await this.clothesManagementQueryRepository.getClothes({
      clothes: new ClothesManagementEntity({
        id: body.id,
        name: body.name,
        tag: body.tag,
        details: body.details,
        registeredAt: body.registeredAt,
        updatedAt: body.updatedAt,
      }),
    });
  }

  // 服の更新
  @Put('update')
  async updateClothes(
    @Body()
    body: {
      id: number;
      name: string;
      tag: string;
      details: string;
      registeredAt: Date;
      updatedAt: Date;
    },
  ): Promise<void> {
    await this.clothesManagementCommandRepository.updateClothes({
      clothes: new ClothesManagementEntity({
        id: body.id,
        name: body.name,
        tag: body.tag,
        details: body.details,
        registeredAt: body.registeredAt,
        updatedAt: body.updatedAt,
      }),
    });
  }

  // 服の削除
  @Delete('delete')
  async deleteClothes(
    @Body()
    body: {
      id: number;
      name: string;
      tag: string;
      details: string;
      registeredAt: Date;
      updatedAt: Date;
    },
  ): Promise<void> {
    await this.clothesManagementCommandRepository.deleteClothes({
      clothes: new ClothesManagementEntity({
        id: body.id,
        name: body.name,
        tag: body.tag,
        details: body.details,
        registeredAt: body.registeredAt,
        updatedAt: body.updatedAt,
      }),
    });
  }
}
