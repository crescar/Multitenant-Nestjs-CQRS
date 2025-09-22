import { Provider, Scope } from '@nestjs/common';
import { UserEntity } from "../entities/user.entity";
import { TENANT_CONNECTION, DataBaseConnectionProvider } from "multiTenact/common/providers/dataBaseConnection.provider";
import { REQUEST } from '@nestjs/core';

export const USER_REPOSITORY = 'USER_REPOSITORY';

export const userRepositoryProviders: Provider = {
    provide: USER_REPOSITORY,
    useFactory: async (connection: DataBaseConnectionProvider  ) => {
        const dataSource = await connection.initialize();
        return dataSource.getRepository(UserEntity);
    },
    inject: [TENANT_CONNECTION, REQUEST],
    scope: Scope.REQUEST,
}