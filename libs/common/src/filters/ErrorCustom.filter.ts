import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';

export interface IErrorCustom {
    action?: string;
    status?: string;
    statusCode?: number;
    data?: any;
    codeError?: string;
}

export class HandlerError extends Error {
    errorData: IErrorCustom = {
        action: 'STOP',
        status: 'ERROR',
        statusCode: HttpStatus.BAD_REQUEST,
        data: null,
        codeError: undefined,
    }
    constructor(
        message: string,
        errorData: IErrorCustom | null = null,
    ) {
        super(message);
        this.name = 'HandlerError';
        if (errorData) {
            this.errorData = { ...this.errorData, ...errorData };
        }
    }
}

@Catch(HandlerError)
export class HandlerErrorFilter implements ExceptionFilter {
  catch(exception: HandlerError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    response
      .status(exception.errorData.statusCode || HttpStatus.INTERNAL_SERVER_ERROR)
      .json({
        action: exception.errorData.action,
        status: exception.errorData.status,
        statusCode: exception.errorData.statusCode,
        message: exception.message,
        data: exception.errorData.data,
        timestamp: new Date().toISOString(),
        path: ctx.getRequest().url,
        ...exception.errorData.codeError ? { codeError: exception.errorData.codeError } : {}
      });
  }
}