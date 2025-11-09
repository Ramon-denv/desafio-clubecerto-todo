import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { LogHttpInterceptor } from './interceptors/log.interceptor';
import * as bodyParser from 'body-parser';
import { SwaggerAuthMiddleware } from './middlewares/swagger.middleware';

const logger = new Logger('Main');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Todo API')
    .setDescription('API de gerenciamento de tarefas com auditoria')
    .setVersion('1.0')
    .addServer('http://localhost:3000', 'Local Development')
    .setContact(
      'Ramon Mendes Peixoto',
      'https://www.linkedin.com/in/ramon-denv/',
      'ramonmendespeixoto008@gmail.com'
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  if (process.env.NODE_ENV !== 'prd') {
    SwaggerModule.setup('docs', app, document);
  } else {
    app.use('/docs', app.get(SwaggerAuthMiddleware).use.bind(app.get(SwaggerAuthMiddleware)));
    SwaggerModule.setup('docs', app, document);
  }
  app.enableCors();
  app.use(bodyParser.json({ limit: '1mb' }));
  app.use(bodyParser.urlencoded({ limit: '1mb', extended: true }));
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new LogHttpInterceptor());
  await app.listen(Number(process.env.PORT), () =>
    logger.log(
      `API running on port ${process.env.PORT} | env: ${process.env.NODE_ENV} `,
    ),
  );
}
bootstrap();