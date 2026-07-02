import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private excludedBodyPaths = [
    '/auth/login',
    '/auth/register',
    '/auth/refresh',
  ];

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const start = Date.now();
    const showBody = !this.excludedBodyPaths.includes(request.url);

    console.log(JSON.stringify({
      params: request.params,
      query: request.query,
      body: showBody ? request.body : '[HIDDEN]',
    }));

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - start;
        console.log({
          method: request.method,
          url: request.url,
          duration: `${duration}ms`,
        });
      }),
    );
  }
}