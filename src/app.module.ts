import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WorkerModule } from './worker/worker.module';
import { HealthController } from './health/health.controller';

@Module({
  imports: [WorkerModule],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
