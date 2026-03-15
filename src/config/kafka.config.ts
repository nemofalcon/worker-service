import { Transport, KafkaOptions } from '@nestjs/microservices';

export const kafkaConfig: KafkaOptions = {
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'worker-service',
      brokers: ['localhost:29092'],
    },
    consumer: {
      groupId: 'worker-consumer',
    },
  },
};
