import { Global, Module,  } from '@nestjs/common';
import { DataBaseConnectionProvider, TENANT_CONNECTION } from './providers/dataBaseConnection.provider';
import { databaseAdminProvider } from './providers/dataBaseAdmin.provider';
import { tennantConnectionRepositoryProviders } from './database/repositories/admiRepositories/tennantConnections.repository';
import { HandlerCQRSExecute } from './utils/handlerCQRSExecute.util';

@Global()
@Module({
  providers: [
    databaseAdminProvider,
    tennantConnectionRepositoryProviders,
    {
      provide: TENANT_CONNECTION,
      useClass: DataBaseConnectionProvider,
    },
    HandlerCQRSExecute,
  ],
  exports: [
    databaseAdminProvider,
    {
      provide: TENANT_CONNECTION,
      useClass: DataBaseConnectionProvider,
    },
    HandlerCQRSExecute,
  ],
})
export class CommonModule {}