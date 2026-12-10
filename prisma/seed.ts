/**
 * Datos iniciales del sistema (catálogos y parámetros). Se puede ejecutar varias veces:
 * usa upsert, así que no duplica registros.  →  npm run db:seed
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { randomBytes } from 'node:crypto';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { hashPassword } from '../src/auth/password.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

// ─── Permisos por módulo ───
const PERMISOS: [codigo: string, modulo: string, descripcion: string][] = [
  ['usuarios.ver', 'usuarios', 'Ver usuarios'],
  ['usuarios.gestionar', 'usuarios', 'Crear, editar y desactivar usuarios'],
  ['roles.gestionar', 'usuarios', 'Gestionar roles y permisos'],
  ['bitacora.ver', 'auditoria', 'Consultar la bitácora de operaciones'],
  ['clientes.ver', 'clientes', 'Ver clientes y garantes'],
  ['clientes.gestionar', 'clientes', 'Registrar y editar clientes y garantes'],
  [
    'evaluaciones.gestionar',
    'creditos',
    'Registrar evaluaciones de capacidad de pago',
  ],
  ['prestamos.ver', 'creditos', 'Ver préstamos y planes de pago'],
  ['prestamos.crear', 'creditos', 'Registrar solicitudes de préstamo'],
  ['prestamos.aprobar', 'creditos', 'Aprobar o rechazar préstamos'],
  ['prestamos.desembolsar', 'creditos', 'Registrar el desembolso'],
  ['prestamos.reprogramar', 'creditos', 'Reprogramar préstamos'],
  ['pagos.ver', 'cobranza', 'Ver pagos'],
  ['pagos.registrar', 'cobranza', 'Registrar pagos'],
  ['pagos.anular', 'cobranza', 'Anular pagos'],
  ['cobranza.ver', 'cobranza', 'Ver cartera en mora'],
  ['cobranza.gestionar', 'cobranza', 'Registrar gestiones de cobranza'],
  ['reportes.ver', 'reportes', 'Ver reportes y panel de indicadores'],
  [
    'parametros.gestionar',
    'configuracion',
    'Editar tasas de mora, feriados, productos y parámetros',
  ],
];

const TODOS = PERMISOS.map(([c]) => c);
const ROLES: {
  codigo: string;
  nombre: string;
  descripcion: string;
  permisos: string[];
}[] = [
  {
    codigo: 'ADMIN',
    nombre: 'Administrador del sistema',
    descripcion: 'Acceso total',
    permisos: TODOS,
  },
  {
    codigo: 'GERENTE',
    nombre: 'Gerente general',
    descripcion: 'Aprueba créditos y consulta toda la cartera',
    permisos: TODOS.filter(
      (p) => !['usuarios.gestionar', 'roles.gestionar'].includes(p),
    ),
  },
  {
    codigo: 'JEFE_CREDITOS',
    nombre: 'Jefa(e) de créditos',
    descripcion: 'Coordina a las asesoras y aprueba créditos',
    permisos: [
      'clientes.ver',
      'clientes.gestionar',
      'evaluaciones.gestionar',
      'prestamos.ver',
      'prestamos.crear',
      'prestamos.aprobar',
      'prestamos.desembolsar',
      'prestamos.reprogramar',
      'pagos.ver',
      'cobranza.ver',
      'reportes.ver',
    ],
  },
  {
    codigo: 'ASESOR_CREDITO',
    nombre: 'Asesor(a) de crédito',
    descripcion: 'Registra clientes, evaluaciones y préstamos',
    permisos: [
      'clientes.ver',
      'clientes.gestionar',
      'evaluaciones.gestionar',
      'prestamos.ver',
      'prestamos.crear',
      'pagos.ver',
    ],
  },
  {
    codigo: 'JEFE_COBRANZA',
    nombre: 'Jefe(a) de cobranza',
    descripcion: 'Supervisa pagos, mora y gestiones de cobro',
    permisos: [
      'clientes.ver',
      'prestamos.ver',
      'pagos.ver',
      'pagos.registrar',
      'pagos.anular',
      'cobranza.ver',
      'cobranza.gestionar',
      'reportes.ver',
    ],
  },
  {
    codigo: 'AUXILIAR_COBRANZA',
    nombre: 'Auxiliar de cobranza',
    descripcion: 'Registra pagos y gestiones de cobro',
    permisos: [
      'clientes.ver',
      'prestamos.ver',
      'pagos.ver',
      'pagos.registrar',
      'cobranza.ver',
      'cobranza.gestionar',
    ],
  },
];

const PRODUCTOS = [
  {
    codigo: 'PE',
    nombre: 'Préstamo personal',
    descripcion: 'Consumo, pagado con sueldo u otro ingreso fijo',
  },
  {
    codigo: 'CO',
    nombre: 'Préstamo para comerciantes',
    descripcion: 'Capital de trabajo o mercadería',
  },
  {
    codigo: 'MC',
    nombre: 'Microcrédito',
    descripcion: 'Actividad productiva por cuenta propia',
  },
];

// Planilla de Mora v.3
const TRAMOS_MORA = [
  { id: 1, diasDesde: 1, diasHasta: 30, tasaAnual: '0.15' },
  { id: 2, diasDesde: 31, diasHasta: 60, tasaAnual: '0.25' },
  { id: 3, diasDesde: 61, diasHasta: 90, tasaAnual: '0.35' },
  { id: 4, diasDesde: 91, diasHasta: null, tasaAnual: '0.45' },
];

// Hoja "Cuotas"
const CATEGORIAS = [
  {
    codigo: 'VIGENTE',
    nombre: 'Vigente',
    diasDesde: 0,
    diasHasta: 30,
    orden: 1,
  },
  {
    codigo: 'VENCIDA',
    nombre: 'Vencida',
    diasDesde: 31,
    diasHasta: 90,
    orden: 2,
  },
  {
    codigo: 'EJECUCION',
    nombre: 'En ejecución',
    diasDesde: 91,
    diasHasta: 360,
    orden: 3,
  },
  {
    codigo: 'CASTIGO',
    nombre: 'En castigo',
    diasDesde: 361,
    diasHasta: null,
    orden: 4,
  },
];

// Feriados nacionales y de La Paz (verificar cada año con el decreto oficial)
const FERIADOS: [string, string][] = [
  ['2026-01-01', 'Año Nuevo'],
  ['2026-01-22', 'Día del Estado Plurinacional'],
  ['2026-02-16', 'Carnaval'],
  ['2026-02-17', 'Carnaval'],
  ['2026-04-03', 'Viernes Santo'],
  ['2026-05-01', 'Día del Trabajo'],
  ['2026-06-04', 'Corpus Christi'],
  ['2026-06-21', 'Año Nuevo Andino Amazónico'],
  ['2026-07-16', 'Efeméride de La Paz'],
  ['2026-08-06', 'Día de la Independencia'],
  ['2026-11-02', 'Día de Todos los Santos'],
  ['2026-12-25', 'Navidad'],
  ['2027-01-01', 'Año Nuevo'],
  ['2027-01-22', 'Día del Estado Plurinacional'],
  ['2027-02-08', 'Carnaval'],
  ['2027-02-09', 'Carnaval'],
  ['2027-03-26', 'Viernes Santo'],
  ['2027-05-01', 'Día del Trabajo'],
  ['2027-05-27', 'Corpus Christi'],
  ['2027-06-21', 'Año Nuevo Andino Amazónico'],
  ['2027-07-16', 'Efeméride de La Paz'],
  ['2027-08-06', 'Día de la Independencia'],
  ['2027-11-02', 'Día de Todos los Santos'],
  ['2027-12-25', 'Navidad'],
];

const PARAMETROS: [string, string, string][] = [
  [
    'margen_seguridad',
    '0.20',
    'Margen descontado al saldo disponible para obtener la capacidad de pago',
  ],
  [
    'mora_base_dias',
    '360',
    'Días del año usados en el cálculo del interés penal',
  ],
  ['mora_cargo_fijo_cuota', '0', 'Cargo fijo (Bs) sumado a cada cuota en mora'],
  [
    'dias_no_habiles',
    '0,6',
    'Días de la semana sin vencimientos (0 = domingo, 6 = sábado)',
  ],
  [
    'exigir_expediente_completo',
    'SI',
    'SI = no se aprueba un préstamo sin los documentos obligatorios del cliente y sus garantes; NO = solo se avisa',
  ],
  ['empresa_nombre', 'ASCOMPANY S.R.L.', 'Razón social para reportes'],
  ['empresa_nit', '376081029', 'NIT para reportes'],
  [
    'empresa_direccion',
    '',
    'Dirección impresa en planes de pago (confirmar con la empresa)',
  ],
  ['empresa_telefono', '', 'Teléfono impreso en planes de pago'],
];

async function main() {
  for (const [codigo, modulo, descripcion] of PERMISOS) {
    await prisma.permiso.upsert({
      where: { codigo },
      update: { modulo, descripcion },
      create: { codigo, modulo, descripcion },
    });
  }
  const permisos = new Map(
    (await prisma.permiso.findMany()).map((p) => [p.codigo, p.id]),
  );

  for (const r of ROLES) {
    const rol = await prisma.rol.upsert({
      where: { codigo: r.codigo },
      update: { nombre: r.nombre, descripcion: r.descripcion },
      create: {
        codigo: r.codigo,
        nombre: r.nombre,
        descripcion: r.descripcion,
      },
    });
    await prisma.rolPermiso.deleteMany({ where: { rolId: rol.id } });
    await prisma.rolPermiso.createMany({
      data: r.permisos.map((p) => ({
        rolId: rol.id,
        permisoId: permisos.get(p)!,
      })),
    });
  }

  for (const p of PRODUCTOS) {
    await prisma.producto.upsert({
      where: { codigo: p.codigo },
      update: {},
      create: p,
    });
  }
  for (const t of TRAMOS_MORA) {
    await prisma.tramoMora.upsert({
      where: { id: t.id },
      update: {},
      create: t,
    });
  }
  for (const c of CATEGORIAS) {
    await prisma.categoriaCartera.upsert({
      where: { codigo: c.codigo },
      update: {},
      create: c,
    });
  }
  for (const [fecha, descripcion] of FERIADOS) {
    const f = new Date(`${fecha}T00:00:00Z`);
    await prisma.feriado.upsert({
      where: { fecha: f },
      update: { descripcion },
      create: { fecha: f, descripcion },
    });
  }
  for (const [clave, valor, descripcion] of PARAMETROS) {
    await prisma.parametro.upsert({
      where: { clave },
      update: { descripcion },
      create: { clave, valor, descripcion },
    });
  }

  // Usuario administrador inicial (solo si todavía no existe ninguno)
  const rolAdmin = await prisma.rol.findUniqueOrThrow({
    where: { codigo: 'ADMIN' },
  });
  if (!(await prisma.usuario.count({ where: { rolId: rolAdmin.id } }))) {
    const password =
      process.env.SEED_ADMIN_PASSWORD ||
      `Adm${randomBytes(6).toString('base64url')}9`;
    await prisma.usuario.create({
      data: {
        username: 'admin',
        passwordHash: await hashPassword(password),
        nombres: 'Administrador',
        apellidos: 'del Sistema',
        rolId: rolAdmin.id,
        debeCambiarPassword: true,
      },
    });
    console.log(
      `\n  Usuario administrador creado →  usuario: admin   contraseña: ${password}`,
    );
    console.log(
      '  (anótela: no se vuelve a mostrar; el sistema pedirá cambiarla al ingresar)\n',
    );
  }

  console.log(
    `Seed listo: ${PERMISOS.length} permisos, ${ROLES.length} roles, ${PRODUCTOS.length} productos, ` +
      `${TRAMOS_MORA.length} tramos de mora, ${CATEGORIAS.length} categorías, ${FERIADOS.length} feriados, ` +
      `${PARAMETROS.length} parámetros.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
