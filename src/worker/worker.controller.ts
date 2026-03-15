import { Controller } from '@nestjs/common';
import { WorkerService } from './worker.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateDocumentDto } from 'src/dto/create-document.dto';
import { HealthService } from 'src/health/health.service';
@Controller('worker')
export class WorkerController {
  constructor(private readonly workerService: WorkerService, private health: HealthService) {}

  @MessagePattern('documents.create')
  create(@Payload() data: CreateDocumentDto) {
    return this.workerService.createDocument(data);
  }

  @MessagePattern('worker.health')
  async checkHealth() {
    return this.health.checkHealth();
  }
}
