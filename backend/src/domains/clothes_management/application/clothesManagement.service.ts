import { Inject } from '@nestjs/common';
import { IClothesManagementCommandRepository } from '../domain/interfaces/clothesManagement.command.interface';
import { ClothesManagementEntity } from '../domain/entities/clothes-management.entity';
import { IClothesManagementQueryRepository } from '../domain/interfaces/clothesManagement.query.interface';

export class ClothesManagementService {
  constructor(
    @Inject('CLOTHES_MANAGEMENT_COMMAND_REPOSITORY')
    private readonly clothesManagementCommandRepository: IClothesManagementCommandRepository,
    @Inject('CLOTHES_MANAGEMENT_QUERY_REPOSITORY')
    private readonly clothesManagementQueryRepository: IClothesManagementQueryRepository,
  ) {}

  // 服を登録する
  async registerClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void> {
    await this.clothesManagementCommandRepository.registerClothes({
      clothes,
    });
  }

  // 服を取得する
  async getClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<ClothesManagementEntity> {
    return await this.clothesManagementQueryRepository.getClothes({
      clothes,
    });
  }

  // 服を更新する
  async updateClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void> {
    await this.clothesManagementCommandRepository.updateClothes({
      clothes,
    });
  }

  // 服を削除する
  async deleteClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void> {
    await this.clothesManagementCommandRepository.deleteClothes({
      clothes,
    });
  }
}
