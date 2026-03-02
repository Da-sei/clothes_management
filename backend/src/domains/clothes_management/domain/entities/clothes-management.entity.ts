export class ClothesManagementEntity {
  public readonly id: number;
  public readonly name: string;
  public readonly tag: string;
  public readonly details: string;
  public readonly registeredAt: Date;
  public readonly updatedAt: Date;

  constructor({
    id,
    name,
    tag,
    details,
    registeredAt,
    updatedAt,
  }: {
    id: number;
    name: string;
    tag: string;
    details: string;
    registeredAt: Date;
    updatedAt: Date;
  }) {
    this.id = id;
    this.name = name;
    this.tag = tag;
    this.details = details;
    this.registeredAt = registeredAt;
    this.updatedAt = updatedAt;
  }

  // 服を登録する
  static create({
    name,
    tag,
    details,
    registeredAt,
    updatedAt,
  }: {
    name: string;
    tag: string;
    details: string;
    registeredAt: Date;
    updatedAt: Date;
  }): ClothesManagementEntity {
    return new ClothesManagementEntity({
      id: 0,
      name,
      tag,
      details,
      registeredAt,
      updatedAt,
    });
  }

  // 服を取得する
  get(): ClothesManagementEntity {
    return new ClothesManagementEntity({
      ...this,
    });
  }

  // 服を更新する
  update({
    name,
    tag,
    details,
  }: {
    name: string;
    tag: string;
    details: string;
  }): ClothesManagementEntity {
    return new ClothesManagementEntity({
      ...this,
      name,
      tag,
      details,
    });
  }

  // 服を削除する
  delete(): ClothesManagementEntity {
    return new ClothesManagementEntity({
      ...this,
      id: null,
      name: null,
      tag: null,
      details: null,
      registeredAt: null,
      updatedAt: null,
    });
  }
}
