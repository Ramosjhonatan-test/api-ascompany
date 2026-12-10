import { type CanActivate, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
export declare class AutenticacionGuard implements CanActivate {
    private readonly reflector;
    private readonly jwt;
    private readonly prisma;
    constructor(reflector: Reflector, jwt: JwtService, prisma: PrismaService);
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
export declare class PermisosGuard implements CanActivate {
    private readonly reflector;
    constructor(reflector: Reflector);
    canActivate(ctx: ExecutionContext): boolean;
}
