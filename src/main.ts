import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions } from '@nestjs/microservices';
import { kafkaConfig } from './config/kafka.config';
import { LoggerInterceptor } from './logger/logger.interceptor';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    kafkaConfig,
  );

  app.useGlobalInterceptors(new LoggerInterceptor());
  await app.listen();

  console.log('🚀 Worker  service started');
}

bootstrap();
