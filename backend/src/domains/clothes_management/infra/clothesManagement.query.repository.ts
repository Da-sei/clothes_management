import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { IClothesManagementQueryRepository } from '../domain/interfaces/clothesManagement.query.interface';
import { ClothesManagementEntity } from '../domain/entities/clothes-management.entity';

@Injectable()
export class ClothesManagementQueryRepository implements IClothesManagementQueryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<ClothesManagementEntity> {
    try {
      const row = await this.prisma.clothes.findUniqueOrThrow({
        where: { id: clothes.id },
      });
      return new ClothesManagementEntity({
        id: row.id,
        name: row.name,
        tag: row.tag,
        details: row.details,
        registeredAt: row.registeredAt,
        updatedAt: row.updatedAt,
      });
    } catch (error) {
      throw new Error(`服の取得に失敗しました: ${error as string}`);
    }
  }
}
