import { Module } from '@nestjs/common';
import { WorkerController } from './worker.controller';
import { WorkerService } from './worker.service';
import { HealthService } from 'src/health/health.service';

@Module({
  controllers: [WorkerController],
  providers: [WorkerService, HealthService]
})
export class WorkerModule {}
