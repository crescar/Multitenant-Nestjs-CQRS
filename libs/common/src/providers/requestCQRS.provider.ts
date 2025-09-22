
import { AsyncContext } from '@nestjs/cqrs';
import { Request } from 'express';
export class ContextRequest extends AsyncContext {
    constructor(public readonly req: Request) {super()}
}
