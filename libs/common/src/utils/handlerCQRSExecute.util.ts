import { Inject, Injectable } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import type { Request } from "express";
import { ContextRequest } from "../providers/requestCQRS.provider";

@Injectable()
export class HandlerCQRSExecute {
    
    constructor(
        @Inject(REQUEST)
        private readonly request: Request,
        private readonly queryBus: QueryBus,
        private readonly commandBus: CommandBus,
    ) {}

    public async executeQuery<T>(query: any): Promise<T> {
        const contextRequeset = new ContextRequest (this.request);
        return this.queryBus.execute<T>(query, contextRequeset);
    }
      
    public async executeCommand<T>(command: any): Promise<T> {
        const contextRequeset = new ContextRequest (this.request);
        return this.commandBus.execute<T>(command, contextRequeset);
    }
}