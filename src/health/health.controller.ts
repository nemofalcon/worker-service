import { Controller, Get } from '@nestjs/common';
import { db } from 'src/db/db.service';

@Controller('health')
export class HealthController {

  @Get()
  async health() {

    const start = Date.now();

    let dbStatus = 'ok';
    let kafkaStatus = 'ok';

    try {
      await db.query('SELECT 1');
    } catch {
      dbStatus = 'error';
    }

    const memory = process.memoryUsage();

    const responseTime = Date.now() - start;

    const status =
      dbStatus === 'ok' && kafkaStatus === 'ok'
        ? 'ok'
        : 'degraded';

    return {
      status,

      service: {
        name: process.env.SERVICE_NAME || 'service',
        version: process.env.APP_VERSION || '1.0.0',
        environment: process.env.NODE_ENV || 'development',
      },

      system: {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        responseTime: `${responseTime}ms`,
      },

      dependencies: {
        database: dbStatus,
        kafka: kafkaStatus,
      },

      resources: {
        memory: {
          rss: memory.rss,
          heapTotal: memory.heapTotal,
          heapUsed: memory.heapUsed,
        },
      },

    };
  }
}