import { Module } from '@nestjs/common';
import { ClothesManagementController } from './controller/clothesManagement.controller';
import { ClothesManagementService } from './application/clothesManagement.service';
import { ClothesManagementCommandRepository } from './infra/clothesManagement.command.repository';
import { ClothesManagementQueryRepository } from './infra/clothesManagement.query.repository';

@Module({
  imports: [],
  controllers: [ClothesManagementController],
  providers: [
    ClothesManagementService,
    {
      provide: 'CLOTHES_MANAGEMENT_COMMAND_REPOSITORY',
      useClass: ClothesManagementCommandRepository,
    },
    {
      provide: 'CLOTHES_MANAGEMENT_QUERY_REPOSITORY',
      useClass: ClothesManagementQueryRepository,
    },
  ],
  exports: [ClothesManagementService],
})
export class ClothesManagementModule {}
