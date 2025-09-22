import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetUsersQueryImpl } from '../impl';
import { Inject, Scope } from '@nestjs/common';
import { USER_REPOSITORY } from 'multiTenact/common/database/repositories/user.repository';
import { Repository } from 'typeorm';
import { UserEntity } from 'multiTenact/common/database/entities/user.entity';

@QueryHandler(GetUsersQueryImpl, {
    scope: Scope.REQUEST,
})
export class GetUsersQueryHandler implements IQueryHandler<GetUsersQueryImpl> {
    constructor(
        @Inject(USER_REPOSITORY) 
        private readonly userRepository: Repository<UserEntity>
    ) { }
    async execute(query: GetUsersQueryImpl): Promise<any> {
        return await this.userRepository.find();
    }
}