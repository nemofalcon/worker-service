import { Controller } from '@nestjs/common';
import { WorkerService } from './worker.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateDocumentDto } from 'src/dto/create-document.dto';
@Controller('worker')
export class WorkerController {
  constructor(private readonly workerService: WorkerService) {}

  @MessagePattern('documents.create')
  create(@Payload() data: CreateDocumentDto) {
    return this.workerService.createDocument(data);
  }
}
