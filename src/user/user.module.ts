import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UsersHandlersQueries } from './queries/handlers';
import { userRepositoryProviders } from 'multiTenact/common/database/repositories/user.repository';
import { UserHandlerCommands } from './commands/handlers';

@Module({
  providers: [
    userRepositoryProviders,
    ...UsersHandlersQueries,
    ...UserHandlerCommands
  ],
  controllers: [UserController]
})
export class UserModule {}
