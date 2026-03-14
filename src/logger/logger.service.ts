import pino from 'pino';

const pinoLogger = pino({
  level: process.env.LOG_LEVEL || 'info',

  timestamp: pino.stdTimeFunctions.isoTime,

  base: {
    service: process.env.SERVICE_NAME || 'unknown-service',
  },

  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  },
});

export class LoggerService {

  static info(message: string, meta?: Record<string, any>) {
    pinoLogger.info(meta || {}, message);
  }

  static warn(message: string, meta?: Record<string, any>) {
    pinoLogger.warn(meta || {}, message);
  }

  static debug(message: string, meta?: Record<string, any>) {
    pinoLogger.debug(meta || {}, message);
  }

  static error(message: string, error?: any, meta?: Record<string, any>) {
    pinoLogger.error(
      {
        ...(meta || {}),
        error: error?.message,
        stack: error?.stack,
      },
      message,
    );
  }
}