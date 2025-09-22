import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";
import { CreateUserCommandImpl } from "../impl";
import { USER_REPOSITORY } from 'multiTenact/common/database/repositories/user.repository';
import { Repository } from 'typeorm';
import { UserEntity } from 'multiTenact/common/database/entities/user.entity';

@CommandHandler(CreateUserCommandImpl)
export class CreateUserCommandHandler implements ICommandHandler<CreateUserCommandImpl> {
    constructor(
        @Inject(USER_REPOSITORY) 
        private readonly userRepository: Repository<UserEntity>
    ) { }

    async execute(command: CreateUserCommandImpl): Promise<any> {
        const { user } = command;
        const newUser = this.userRepository.create(user);
        return await this.userRepository.save(newUser);
    }
}