import { CreateUserDto } from "src/user/dto/createUser.dto";

export class CreateUserCommandImpl {
    constructor(
        public user: CreateUserDto
    ) {}
}
