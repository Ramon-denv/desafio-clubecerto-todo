import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CustomLogger } from 'src/utils/custom-logger.service';

export class LogHttpInterceptor implements NestInterceptor {
  private readonly logger: CustomLogger;
  constructor() {
    this.logger = new CustomLogger(LogHttpInterceptor.name);
  }
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const dt = Date.now();
    return next.handle().pipe(
      tap(() => {
        const request = context.switchToHttp().getRequest();
        this.logger.log(`URL: ${request.url}`);
        this.logger.log(`METHOD: ${request.method}`);
        this.logger.log(`Execução levou : ${Date.now() - dt} milisegundos`);
      }),
    );
  }
}
