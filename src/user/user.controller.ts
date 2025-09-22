import { Body, Controller, Get, Post } from '@nestjs/common';
import { GetUsersQueryImpl } from './queries/impl';
import { HandlerCQRSExecute } from 'multiTenact/common/utils/handlerCQRSExecute.util';
import { CreateUserDto } from './dto/createUser.dto';
import { CreateUserCommandImpl } from './commands/impl';

@Controller('user')
export class UserController {

    constructor( private readonly handlerCQRSExecute: HandlerCQRSExecute) {}

    @Get()
    async findAll() {
        return this.handlerCQRSExecute.executeQuery(
            new GetUsersQueryImpl()
        );
    }

    @Post()
    async create(@Body() user: CreateUserDto) {
        return this.handlerCQRSExecute.executeCommand(
            new CreateUserCommandImpl(user)
        );
    }
}
