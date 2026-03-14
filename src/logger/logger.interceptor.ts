import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

import { Observable, tap } from 'rxjs';
import { LoggerService } from './logger.service';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {

    const start = Date.now();
    const type = context.getType();

    // HTTP (Gateway)
    if (type === 'http') {

      const req = context.switchToHttp().getRequest();
      const res = context.switchToHttp().getResponse();

      const requestId = req.requestId || req.headers['x-request-id'];

      LoggerService.info('HTTP request', {
        requestId,
        method: req.method,
        url: req.url,
        body: req.body,
      });

      return next.handle().pipe(
        tap(() => {

          const duration = Date.now() - start;

          LoggerService.info('HTTP response', {
            requestId,
            status: res.statusCode,
            duration: `${duration}ms`,
          });

        }),
      );
    }

    // Kafka / RPC (microservices)
    if (type === 'rpc') {

      const data = context.switchToRpc().getData();

      const requestId = data?.requestId;

      LoggerService.info('RPC request', {
        requestId,
        pattern: context.getHandler().name,
        data,
      });

      return next.handle().pipe(
        tap(() => {

          const duration = Date.now() - start;

          LoggerService.info('RPC response', {
            requestId,
            pattern: context.getHandler().name,
            duration: `${duration}ms`,
          });

        }),
      );
    }

    return next.handle();
  }
}