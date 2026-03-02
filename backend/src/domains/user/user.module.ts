import { Module } from '@nestjs/common';
import { UserController } from './controller/user.controller';
import { UserService } from './application/user.service';
import { UserCommandRepository } from './infra/user.command.repository';
import { UserQueryRepository } from './infra/user.query.repository';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: 'USER_COMMAND_REPOSITORY',
      useClass: UserCommandRepository,
    },
    {
      provide: 'USER_QUERY_REPOSITORY',
      useClass: UserQueryRepository,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
