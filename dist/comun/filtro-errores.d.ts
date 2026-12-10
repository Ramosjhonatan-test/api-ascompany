import { type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import type { Response } from 'express';
export declare class FiltroErrores implements ExceptionFilter {
    private readonly log;
    catch(error: unknown, host: ArgumentsHost): Response<any, Record<string, any>>;
}
