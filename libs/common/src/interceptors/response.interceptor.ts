import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common";
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        return next.handle().pipe(
            map(data => ({
                action: 'CONTINUE',
                status: 'SUCCESS',
                statusCode: context.switchToHttp().getResponse().statusCode,
                message: 'Request successful',
                data: data || null,
                timestamp: new Date().toISOString(),
                path: context.switchToHttp().getRequest().url
            }))
        );
    }
}