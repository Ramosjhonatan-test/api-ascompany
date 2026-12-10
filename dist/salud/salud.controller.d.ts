import { PrismaService } from '../prisma/prisma.service.js';
export declare class SaludController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    verificar(): Promise<{
        estado: string;
        baseDatos: string;
        fecha: string;
    }>;
}
