import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { IClothesManagementCommandRepository } from '../domain/interfaces/clothesManagement.command.interface';
import { ClothesManagementEntity } from '../domain/entities/clothes-management.entity';

@Injectable()
export class ClothesManagementCommandRepository implements IClothesManagementCommandRepository {
  constructor(private readonly prisma: PrismaService) {}

  async registerClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void> {
    try {
      await this.prisma.clothes.create({
        data: {
          name: clothes.name,
          tag: clothes.tag,
          details: clothes.details,
        },
      });
    } catch (error) {
      throw new Error(`服の登録に失敗しました: ${error as string}`);
    }
  }

  async updateClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void> {
    try {
      await this.prisma.clothes.update({
        where: { id: clothes.id },
        data: {
          name: clothes.name,
          tag: clothes.tag,
          details: clothes.details,
        },
      });
    } catch (error) {
      throw new Error(`服の更新に失敗しました: ${error as string}`);
    }
  }

  async deleteClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void> {
    try {
      await this.prisma.clothes.delete({
        where: { id: clothes.id },
      });
    } catch (error) {
      throw new Error(`服の削除に失敗しました: ${error as string}`);
    }
  }
}
