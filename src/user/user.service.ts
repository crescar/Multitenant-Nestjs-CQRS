import { Inject, Injectable } from '@nestjs/common';
import { UserEntity } from 'multiTenact/common/database/entities/user.entity';
import { USER_REPOSITORY } from 'multiTenact/common/database/repositories/user.repository';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {

    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository: Repository<UserEntity>,
    ) { }

    async findAll(): Promise<UserEntity[]> {
        return this.userRepository.find();
    }

}
