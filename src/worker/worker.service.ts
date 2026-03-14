import { Injectable } from '@nestjs/common';
import { db } from 'src/db/db.service';
import { CreateDocumentDto } from 'src/dto/create-document.dto';
import { LoggerService } from 'src/logger/logger.service';

@Injectable()
export class WorkerService {

  async createDocument(data: CreateDocumentDto, requestId?: string) {

    const client = await db.connect();

    try {

      await client.query('BEGIN');

      LoggerService.info('Document creation started', {
        requestId,
        full_name: data.full_name,
        created_by: data.created_by,
      });

      const query = `
        INSERT INTO documents
        (full_name, phone, passport, amount, comment, created_by)
        VALUES ($1,$2,$3,$4,$5,$6)
        RETURNING id
      `;

      const values = [
        data.full_name,
        data.phone,
        data.passport,
        data.amount,
        data.comment,
        data.created_by,
      ];

      const result = await client.query(query, values);

      await client.query('COMMIT');

      LoggerService.info('Document inserted', {
        requestId,
        documentId: result.rows[0].id,
      });

      return {
        success: true,
        message: 'Yozildi',
        documentId: result.rows[0].id,
      };

    } catch (error) {

      await client.query('ROLLBACK');

      LoggerService.error('Document creation failed', error, {
        requestId,
      });

      return {
        success: false,
        error_code: 'INTERNAL_ERROR',
        message: 'Server xatosi',
      };

    } finally {

      client.release();

    }

  }

}