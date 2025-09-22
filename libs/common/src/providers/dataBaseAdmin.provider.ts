export const DATABASE_ADMIN = 'ADMIN_DATABASE';
import { Provider, Scope } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { TennantConnectionsEntity } from '../database/entities/admiEntities/tennantConnections.entity';

export const databaseAdminProvider: Provider = {
    provide: DATABASE_ADMIN,
    useFactory: async (): Promise<DataSource> => {
        const dataSource = new DataSource({
            type: 'postgres',
            host: process.env.ADMIN_DB_HOST || 'localhost',
            port: process.env.ADMIN_DB_PORT ? +process.env.ADMIN_DB_PORT : 5432,
            username: process.env.ADMIN_DB_USERNAME || 'admin',
            password: process.env.ADMIN_DB_PASSWORD || 'admin_password',
            database: process.env.ADMIN_DB_NAME || 'main_db',
            schema: process.env.ADMIN_DB_SCHEMA || 'tennants',
            entities: [TennantConnectionsEntity],
            synchronize: false,
        });
        return dataSource.initialize();
    },
    scope: Scope.REQUEST,
}