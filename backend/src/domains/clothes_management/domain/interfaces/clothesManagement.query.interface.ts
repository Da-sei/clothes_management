import { ClothesManagementEntity } from '../entities/clothes-management.entity';

export interface IClothesManagementQueryRepository {
  // 服を取得する
  getClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<ClothesManagementEntity>;
}
