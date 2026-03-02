import { ClothesManagementEntity } from '../entities/clothes-management.entity';

export interface IClothesManagementCommandRepository {
  // 服の登録
  registerClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void>;

  // 服の更新
  updateClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void>;

  // 服の削除
  deleteClothes({
    clothes,
  }: {
    clothes: ClothesManagementEntity;
  }): Promise<void>;
}
