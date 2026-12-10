import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hashPassword } from '../auth/password.js';
import { BitacoraService } from '../bitacora/bitacora.service.js';
import { contexto } from '../comun/contexto.js';
import { paginar, resultadoPaginado } from '../comun/util.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  ActualizarUsuarioDto,
  CrearUsuarioDto,
  FiltroUsuariosDto,
} from './usuarios.dto.js';

/** Campos que se devuelven: nunca el hash de la contraseña. */
const SELECCION = {
  id: true,
  username: true,
  nombres: true,
  apellidos: true,
  ci: true,
  email: true,
  telefono: true,
  activo: true,
  debeCambiarPassword: true,
  ultimoAcceso: true,
  bloqueadoHasta: true,
  creadoEn: true,
  rol: { select: { id: true, codigo: true, nombre: true } },
} satisfies Prisma.UsuarioSelect;

@Injectable()
export class UsuariosService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bitacora: BitacoraService,
  ) {}

  async listar(f: FiltroUsuariosDto) {
    const where: Prisma.UsuarioWhereInput = {
      rolId: f.rolId,
      OR: f.buscar
        ? ['username', 'nombres', 'apellidos', 'ci'].map((campo) => ({
            [campo]: { contains: f.buscar, mode: 'insensitive' as const },
          }))
        : undefined,
    };
    const [datos, total] = await this.prisma.$transaction([
      this.prisma.usuario.findMany({
        where,
        select: SELECCION,
        orderBy: { nombres: 'asc' },
        ...paginar(f),
      }),
      this.prisma.usuario.count({ where }),
    ]);
    return resultadoPaginado(datos, total, f);
  }

  /** Asesores activos (para asignar préstamos y filtrar reportes). */
  asesores() {
    return this.prisma.usuario.findMany({
      where: {
        activo: true,
        rol: { codigo: { in: ['ASESOR_CREDITO', 'JEFE_CREDITOS', 'GERENTE'] } },
      },
      select: {
        id: true,
        nombres: true,
        apellidos: true,
        rol: { select: { codigo: true } },
      },
      orderBy: { nombres: 'asc' },
    });
  }

  async obtener(id: number) {
    const u = await this.prisma.usuario.findUnique({
      where: { id },
      select: SELECCION,
    });
    if (!u) throw new NotFoundException('Usuario no encontrado');
    return u;
  }

  async crear(dto: CrearUsuarioDto) {
    const { password, ...datos } = dto;
    const u = await this.prisma.usuario.create({
      data: {
        ...datos,
        username: datos.username.toLowerCase(),
        passwordHash: await hashPassword(password),
        debeCambiarPassword: true,
      },
      select: SELECCION,
    });
    await this.bitacora.registrar('CREAR', 'Usuario', u.id, {
      username: u.username,
      rol: u.rol.codigo,
    });
    return u;
  }

  async actualizar(id: number, dto: ActualizarUsuarioDto) {
    const { password, ...datos } = dto;
    if (password)
      throw new BadRequestException(
        'Use "restablecer contraseña" para cambiarla',
      );
    await this.obtener(id);
    if (datos.rolId !== undefined && id === contexto.actual().usuario?.id) {
      throw new BadRequestException('No puede cambiar su propio rol');
    }
    const u = await this.prisma.usuario.update({
      where: { id },
      data: { ...datos, username: datos.username?.toLowerCase() },
      select: SELECCION,
    });
    await this.bitacora.registrar('ACTUALIZAR', 'Usuario', id, datos);
    return u;
  }

  async cambiarEstado(id: number, activo: boolean) {
    if (id === contexto.actual().usuario?.id)
      throw new BadRequestException('No puede desactivarse a sí mismo');
    await this.obtener(id);
    const u = await this.prisma.usuario.update({
      where: { id },
      data: { activo },
      select: SELECCION,
    });
    await this.bitacora.registrar('ACTUALIZAR', 'Usuario', id, { activo });
    return u;
  }

  async restablecerPassword(id: number, password: string) {
    await this.obtener(id);
    await this.prisma.usuario.update({
      where: { id },
      data: {
        passwordHash: await hashPassword(password),
        debeCambiarPassword: true,
        intentosFallidos: 0,
        bloqueadoHasta: null,
      },
    });
    await this.bitacora.registrar('ACTUALIZAR', 'Usuario', id, {
      restablecerPassword: true,
    });
    return {
      mensaje:
        'Contraseña restablecida; el usuario deberá cambiarla al ingresar',
    };
  }

  // ─── Roles y permisos ───

  roles() {
    return this.prisma.rol
      .findMany({
        orderBy: { id: 'asc' },
        include: {
          permisos: { include: { permiso: true } },
          _count: { select: { usuarios: true } },
        },
      })
      .then((roles) =>
        roles.map(({ permisos, _count, ...r }) => ({
          ...r,
          usuarios: _count.usuarios,
          permisos: permisos.map((p) => p.permiso.codigo),
        })),
      );
  }

  permisos() {
    return this.prisma.permiso.findMany({
      orderBy: [{ modulo: 'asc' }, { codigo: 'asc' }],
    });
  }

  async actualizarPermisosRol(rolId: number, codigos: string[]) {
    const rol = await this.prisma.rol.findUnique({ where: { id: rolId } });
    if (!rol) throw new NotFoundException('Rol no encontrado');
    if (rol.codigo === 'ADMIN')
      throw new BadRequestException(
        'Los permisos del administrador no se modifican',
      );
    const permisos = await this.prisma.permiso.findMany({
      where: { codigo: { in: codigos } },
    });
    if (permisos.length !== codigos.length)
      throw new BadRequestException('Hay permisos que no existen');
    await this.prisma.$transaction([
      this.prisma.rolPermiso.deleteMany({ where: { rolId } }),
      this.prisma.rolPermiso.createMany({
        data: permisos.map((p) => ({ rolId, permisoId: p.id })),
      }),
    ]);
    await this.bitacora.registrar('ACTUALIZAR', 'Rol', rolId, {
      permisos: codigos,
    });
    return { mensaje: 'Permisos actualizados' };
  }
}
