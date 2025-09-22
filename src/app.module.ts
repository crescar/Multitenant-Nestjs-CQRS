import {  Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { CommonModule } from 'multiTenact/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CommonModule,
    CqrsModule.forRoot(),
    UserModule,
  ],
})
export class AppModule {}
