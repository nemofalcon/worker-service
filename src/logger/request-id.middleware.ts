import { NextFunction, Request, Response } from 'express';
import { v4 as uuid } from 'uuid';

export interface RequestWithId extends Request {
  requestId?: string;
}

export function requestIdMiddleware(
  req: RequestWithId,
  res: Response,
  next: NextFunction,
) {
  const headerRequestId = req.headers['x-request-id'];

  const requestId =
    typeof headerRequestId === 'string' && headerRequestId.trim() !== ''
      ? headerRequestId
      : `req-${uuid()}`;

  req.requestId = requestId;
  res.setHeader('x-request-id', requestId);

  next();
}