import {  Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { CommonModule } from 'multiTenact/common';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [
    CommonModule,
    CqrsModule.forRoot(),
    UserModule,
  ],
})
export class AppModule {}
