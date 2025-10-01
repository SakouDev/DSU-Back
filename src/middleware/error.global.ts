import { NextFunction, Request, Response } from 'express';
import { StatusError } from '../core/error';
import { logger } from '../../winston.logger';

function unexpectedErrorMiddleware(error: StatusError, req: Request, res: Response, next: NextFunction) {
    logger.error(`Error ${error.code || 500} ${error}`)
    res.status(error.code || 500).send({
        message: error.message,
    })
}

export default unexpectedErrorMiddleware;