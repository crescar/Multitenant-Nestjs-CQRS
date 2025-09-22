export const TENNAT_CONNECTION_REPOSITORY = 'TENNANT_CONNECTION_REPOSITORY';
import { Provider, Scope } from '@nestjs/common';
import { TennantConnectionsEntity } from '../../entities/admiEntities/tennantConnections.entity';
import { DataSource } from 'typeorm';
import { DATABASE_ADMIN } from 'multiTenact/common/providers/dataBaseAdmin.provider';


export const tennantConnectionRepositoryProviders: Provider = {
    provide: TENNAT_CONNECTION_REPOSITORY,
    useFactory: async (connection: DataSource) => {
        const repository = connection.getRepository(TennantConnectionsEntity);
        return repository;
    },
    scope: Scope.REQUEST,
    inject: [DATABASE_ADMIN],
};