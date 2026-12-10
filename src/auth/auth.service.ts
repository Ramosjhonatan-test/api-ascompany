import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import type { UsuarioSesion } from '../comun/contexto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { hashPassword, verificarPassword } from './password.js';

/** Intentos fallidos antes de bloquear la cuenta, y duración del bloqueo. */
export const MAX_INTENTOS = 5;
export const MINUTOS_BLOQUEO = 15;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly bitacora: BitacoraService,
  ) {}

  async login(username: string, password: string) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { username: username.toLowerCase() },
      include: { rol: true },
    });

    // La contraseña se verifica antes de decidir nada (tiempo constante).
    const correcta = await verificarPassword(password, usuario?.passwordHash);
    const generico = new UnauthorizedException(
      'Usuario o contraseña incorrectos',
    );

    if (!usuario) {
      await this.bitacora.registrar('LOGIN_FALLIDO', 'Usuario', null, {
        username,
      });
      throw generico;
    }
    if (usuario.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
      await this.bitacora.registrar(
        'LOGIN_FALLIDO',
        'Usuario',
        usuario.id,
        { motivo: 'bloqueado' },
        undefined,
        usuario.id,
      );
      throw new UnauthorizedException(
        `Cuenta bloqueada temporalmente por intentos fallidos. Intente después de ${MINUTOS_BLOQUEO} minutos.`,
      );
    }
    if (!correcta || !usuario.activo || !usuario.rol.activo) {
      const intentos = usuario.intentosFallidos + 1;
      await this.prisma.usuario.update({
        where: { id: usuario.id },
        data:
          intentos >= MAX_INTENTOS
            ? {
                intentosFallidos: 0,
                bloqueadoHasta: new Date(Date.now() + MINUTOS_BLOQUEO * 60_000),
              }
            : { intentosFallidos: intentos },
      });
      await this.bitacora.registrar(
        'LOGIN_FALLIDO',
        'Usuario',
        usuario.id,
        { motivo: correcta ? 'inactivo' : 'contraseña', intentos },
        undefined,
        usuario.id,
      );
      throw generico;
    }

    await this.prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        intentosFallidos: 0,
        bloqueadoHasta: null,
        ultimoAcceso: new Date(),
      },
    });
    await this.bitacora.registrar(
      'LOGIN',
      'Usuario',
      usuario.id,
      undefined,
      undefined,
      usuario.id,
    );

    return {
      accessToken: await this.jwt.signAsync({ sub: usuario.id }),
      usuario: await this.perfil(usuario.id),
    };
  }

  async perfil(id: number): Promise<UsuarioSesion & { email: string | null }> {
    const u = await this.prisma.usuario.findUniqueOrThrow({
      where: { id },
      include: {
        rol: { include: { permisos: { include: { permiso: true } } } },
      },
    });
    return {
      id: u.id,
      username: u.username,
      nombreCompleto: `${u.nombres} ${u.apellidos}`,
      email: u.email,
      rol: u.rol.codigo,
      permisos: u.rol.permisos.map((p) => p.permiso.codigo),
      debeCambiarPassword: u.debeCambiarPassword,
    };
  }

  async cambiarPassword(id: number, actual: string, nueva: string) {
    const u = await this.prisma.usuario.findUniqueOrThrow({ where: { id } });
    if (!(await verificarPassword(actual, u.passwordHash))) {
      throw new BadRequestException('La contraseña actual no es correcta');
    }
    if (actual === nueva)
      throw new BadRequestException(
        'La nueva contraseña debe ser distinta de la actual',
      );
    await this.prisma.usuario.update({
      where: { id },
      data: {
        passwordHash: await hashPassword(nueva),
        debeCambiarPassword: false,
      },
    });
    await this.bitacora.registrar('CAMBIAR_PASSWORD', 'Usuario', id);
    return { mensaje: 'Contraseña actualizada' };
  }
}
