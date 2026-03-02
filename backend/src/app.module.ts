import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ClothesManagementModule } from './domains/clothes_management/clothesManagement.module';
import { UserModule } from './domains/user/user.module';

@Module({
  imports: [PrismaModule, ClothesManagementModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
