import { HttpStatus, Inject, Injectable, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { DataSource, Repository } from "typeorm";
import { createDecipheriv } from 'crypto';
import { UserEntity } from "../database/entities/user.entity";
import 'dotenv/config';
import { HandlerError } from "../filters/ErrorCustom.filter";
import { TennantConnectionsEntity } from "../database/entities/admiEntities/tennantConnections.entity";

import { TENNAT_CONNECTION_REPOSITORY } from "../database/repositories/admiRepositories/tennantConnections.repository";

export const TENANT_CONNECTION = 'TENANT_CONNECTION';

@Injectable({ scope: Scope.REQUEST })
export class DataBaseConnectionProvider {
  constructor(
    @Inject(REQUEST)
    public readonly request: any,
    @Inject(TENNAT_CONNECTION_REPOSITORY)
    private readonly tennatConnectionRepository: Repository<TennantConnectionsEntity>,
  ) {}

  public async initialize(): Promise<DataSource> {
    return await this.getConnection();
  }

  private async getConnection(): Promise<DataSource> {
    const tenantId = this.request.req.headers['x-tenant-id'];
    if (!tenantId || Array.isArray(tenantId)) {
      throw new HandlerError('Invalid or missing Tenant ID in request headers.');
    }
    const tenantConfig = await this.getTenantConfig(tenantId);
    const dataSource = new DataSource({
      type: 'postgres',
      host: tenantConfig.host,
      port: tenantConfig.port,
      username: tenantConfig.username,
      password: tenantConfig.password,
      database: tenantConfig.database,
      entities: [UserEntity],
      synchronize: false,
    });
    return dataSource.initialize();
  }

  private async getTenantConfig(tenantId: string) {
    try {
      const tenant = await this.tennatConnectionRepository.findOneByOrFail({ tennantId: tenantId });
      return {
        host: this.deCrypt(tenant.host),
        port: +this.deCrypt(tenant.port),
        username: this.deCrypt(tenant.username),
        password: this.deCrypt(tenant.password),
        database: this.deCrypt(tenant.database),
      };
    } catch (error) {
      console.error(`Error retrieving tenant configuration for: ${tenantId}`, error);
      throw new HandlerError(`Error retrieving tenant configuration for: ${tenantId}`, {
        codeError: 'TENANT_CONFIG_ERROR',
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR
      });
    }
  }

  private deCrypt(text: string): string {
    const algorithm = 'aes-256-cbc';
    const key = Buffer.from(process.env.ENCRYPTION_KEY || 'default_key_32_characters!!', 'utf-8');
    const iv = Buffer.from(process.env.ENCRYPTION_IV || 'default_iv_16_char', 'utf-8');
    const decipher = createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(text, 'base64', 'utf-8');
    decrypted += decipher.final('utf-8');
    return decrypted;
  }
}