import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { clasificarCartera, sumarDias } from '../src/calculos/index.js';
import { hashPassword } from '../src/auth/password.js';
import { hoyISO } from '../src/comun/util.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

/**
 * Prueba de integración del ciclo completo de un crédito:
 * usuarios → cliente/garante → evaluación → préstamo → aprobación → desembolso →
 * mora → pagos → anulación → reprogramación → cancelación → reportes → consulta pública.
 */
describe('Flujo completo de un préstamo (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let admin: string;
  let asesora: string;
  let clienteId: number;
  let garanteId: number;
  let evaluacionId: number;
  let prestamoId: number;
  let numeroCredito: string;
  let pagoId: number;

  const hoy = hoyISO();
  // Identificadores únicos por ejecución: las pruebas se pueden repetir sin borrar la BD
  const run = Date.now().toString(36);
  const sufijo = String(Date.now()).slice(-7);
  const ciCliente = `9${sufijo}`;
  const ciGarante = `8${sufijo}`;
  const userAdmin = `admin_${run}`;
  const userAsesora = `asesora_${run}`;
  const desembolso = sumarDias(hoy, -40); // ~5 cuotas semanales vencidas
  const api = () => request(app.getHttpServer());
  const como = (token: string) => ({ Authorization: `Bearer ${token}` });

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = modulo.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
    prisma = app.get(PrismaService);
    const rolAdmin = await prisma.rol.findUniqueOrThrow({
      where: { codigo: 'ADMIN' },
    });
    await prisma.usuario.create({
      data: {
        username: userAdmin,
        passwordHash: await hashPassword('Admin12345'),
        nombres: 'Admin',
        apellidos: 'Pruebas',
        rolId: rolAdmin.id,
        debeCambiarPassword: true,
      },
    });
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Autenticación y permisos', () => {
    it('rechaza rutas protegidas sin token (401)', async () => {
      await api().get('/clientes').expect(401);
    });

    it('rechaza credenciales incorrectas con un mensaje genérico', async () => {
      const r = await api()
        .post('/auth/login')
        .send({ username: userAdmin, password: 'incorrecta' })
        .expect(401);
      expect(r.body.message).toBe('Usuario o contraseña incorrectos');
      const r2 = await api()
        .post('/auth/login')
        .send({ username: 'no-existe', password: 'x' })
        .expect(401);
      expect(r2.body.message).toBe(r.body.message);
    });

    it('obliga a cambiar la contraseña inicial antes de usar el sistema', async () => {
      const r = await api()
        .post('/auth/login')
        .send({ username: userAdmin, password: 'Admin12345' })
        .expect(200);
      expect(r.body.usuario.debeCambiarPassword).toBe(true);
      const token = r.body.accessToken as string;
      await api().get('/clientes').set(como(token)).expect(403);
      await api()
        .post('/auth/cambiar-password')
        .set(como(token))
        .send({ actual: 'Admin12345', nueva: 'corta' })
        .expect(400);
      await api()
        .post('/auth/cambiar-password')
        .set(como(token))
        .send({ actual: 'Admin12345', nueva: 'NuevaClave2026' })
        .expect(200);
      admin = token;
      await api().get('/clientes').set(como(admin)).expect(200);
    });

    it('el administrador crea una asesora; la asesora no puede registrar pagos (403)', async () => {
      const roles = await api().get('/roles').set(como(admin)).expect(200);
      const rolAsesor = roles.body.find(
        (r: { codigo: string }) => r.codigo === 'ASESOR_CREDITO',
      );
      await api()
        .post('/usuarios')
        .set(como(admin))
        .send({
          username: userAsesora,
          password: 'Asesora2026',
          nombres: 'Lisbeth',
          apellidos: 'Prueba',
          rolId: rolAsesor.id,
        })
        .expect(201);
      // Se le quita la obligación de cambio para la prueba
      await prisma.usuario.update({
        where: { username: userAsesora },
        data: { debeCambiarPassword: false },
      });
      const r = await api()
        .post('/auth/login')
        .send({ username: userAsesora, password: 'Asesora2026' })
        .expect(200);
      asesora = r.body.accessToken;
      await api()
        .post('/pagos')
        .set(como(asesora))
        .send({ prestamoId: 1, monto: 10 })
        .expect(403);
      await api().get('/usuarios').set(como(asesora)).expect(403);
    });
  });

  describe('Clientes, garantes y evaluación', () => {
    it('registra cliente y rechaza CI duplicado', async () => {
      const datos = {
        ci: ciCliente,
        expedido: 'LP',
        nombres: 'María',
        apellidoPaterno: 'Quispe',
        apellidoMaterno: 'Mamani',
        fechaNacimiento: '1990-05-15',
        celular: '71234567',
        actividadEconomica: 'Comercio de abarrotes',
      };
      const r = await api()
        .post('/clientes')
        .set(como(asesora))
        .send(datos)
        .expect(201);
      clienteId = r.body.id;
      await api().post('/clientes').set(como(asesora)).send(datos).expect(409);
      await api()
        .post('/clientes')
        .set(como(asesora))
        .send({ ...datos, ci: 'abc' })
        .expect(400);
      // Menor de edad
      const menor = await api()
        .post('/clientes')
        .set(como(asesora))
        .send({
          ...datos,
          ci: `1${sufijo}`,
          fechaNacimiento: sumarDias(hoy, -365 * 17),
        })
        .expect(400);
      expect(menor.body.message).toBe('Debe ser mayor de 18 años');
    });

    it('busca clientes por apellido', async () => {
      const r = await api()
        .get(`/clientes?buscar=${ciCliente}`)
        .set(como(asesora))
        .expect(200);
      expect(r.body.total).toBe(1);
    });

    it('guarda la ubicación del domicilio y del negocio elegida en el mapa', async () => {
      const r = await api()
        .patch(`/clientes/${clienteId}`)
        .set(como(asesora))
        .send({
          latitud: -16.504712,
          longitud: -68.163321,
          latitudNegocio: -16.5,
          longitudNegocio: -68.15,
        })
        .expect(200);
      expect(Number(r.body.latitud)).toBeCloseTo(-16.504712, 6);
      expect(Number(r.body.longitudNegocio)).toBe(-68.15);
      await api()
        .patch(`/clientes/${clienteId}`)
        .set(como(asesora))
        .send({ latitud: 123 })
        .expect(400);
      // Se puede quitar la ubicación
      const q = await api()
        .patch(`/clientes/${clienteId}`)
        .set(como(asesora))
        .send({ latitudNegocio: null, longitudNegocio: null })
        .expect(200);
      expect(q.body.latitudNegocio).toBeNull();
    });

    it('registra garante', async () => {
      const r = await api()
        .post('/garantes')
        .set(como(asesora))
        .send({
          ci: ciGarante,
          nombres: 'Juan',
          apellidoPaterno: 'Condori',
          ocupacion: 'Chofer',
        })
        .expect(201);
      garanteId = r.body.id;
    });

    it('calcula la capacidad de pago (saldo disponible × 80 %)', async () => {
      const r = await api()
        .post(`/clientes/${clienteId}/evaluaciones`)
        .set(como(asesora))
        .send({
          ventasMensuales: 5000,
          costoVentas: 1500,
          gastosOperativos: 651.68,
          gastosFamiliares: 500,
        })
        .expect(201);
      expect(r.body.saldoDisponible).toBe('2348.32');
      expect(r.body.capacidadPago).toBe('1878.66');
      evaluacionId = r.body.id;
    });
  });

  describe('Direcciones desde el mapa (validación, sin llamar al servicio externo)', () => {
    it('exige sesión y coordenadas o texto válidos', async () => {
      await api()
        .get('/geocodificacion/inversa?lat=-16.5&lng=-68.1')
        .expect(401);
      await api()
        .get('/geocodificacion/inversa?lat=123&lng=-68.1')
        .set(como(asesora))
        .expect(400);
      await api()
        .get('/geocodificacion/inversa?lat=-16.5')
        .set(como(asesora))
        .expect(400);
      const r = await api()
        .get('/geocodificacion/buscar?q=ab')
        .set(como(asesora))
        .expect(400);
      expect(r.body.message).toContain('Escriba al menos 3 letras');
    });
  });

  describe('Documentos escaneados del expediente', () => {
    const PDF = Buffer.from(
      '%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n',
    );
    const PNG = Buffer.concat([
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      Buffer.alloc(32),
    ]);
    let documentoId: number;

    it('lista los requisitos del cliente con el expediente incompleto', async () => {
      const r = await api()
        .get(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .expect(200);
      expect(r.body.requisitos.map((q: { tipo: string }) => q.tipo)).toContain(
        'PATENTE_PUESTO',
      );
      expect(r.body.resumen).toMatchObject({ cumplidos: 0, completo: false });
      expect(r.body.resumen.obligatorios).toBe(r.body.resumen.faltantes.length);
    });

    it('sube un PDF y una imagen; el contenido se reconoce por su firma', async () => {
      const r = await api()
        .post(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'CARNET')
        .field('observacion', 'Anverso y reverso')
        .attach('archivo', PDF, {
          filename: 'carnet maría.pdf',
          contentType: 'application/pdf',
        })
        .expect(201);
      expect(r.body).toMatchObject({
        tipo: 'CARNET',
        mimeType: 'application/pdf',
        nombreOriginal: 'carnet maría.pdf',
      });
      documentoId = r.body.id;
      // El navegador dice PDF, pero el contenido es PNG: manda el contenido
      const img = await api()
        .post(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'CROQUIS_DOMICILIO')
        .attach('archivo', PNG, {
          filename: 'croquis.pdf',
          contentType: 'application/pdf',
        })
        .expect(201);
      expect(img.body.mimeType).toBe('image/png');
    });

    it('rechaza archivos que no son PDF ni imagen, tipos inválidos y envíos sin archivo', async () => {
      await api()
        .post(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'FACTURA_LUZ')
        .attach('archivo', Buffer.from('MZ ejecutable'), {
          filename: 'factura.pdf',
          contentType: 'application/pdf',
        })
        .expect(400);
      await api()
        .post(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'CUALQUIERA')
        .attach('archivo', PDF, { filename: 'x.pdf' })
        .expect(400);
      await api()
        .post(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'FACTURA_LUZ')
        .expect(400);
      await api()
        .post('/clientes/999999999/documentos')
        .set(como(asesora))
        .field('tipo', 'CARNET')
        .attach('archivo', PDF, { filename: 'x.pdf' })
        .expect(404);
    });

    it('devuelve el archivo original y el avance del expediente', async () => {
      const r = await api()
        .get(`/documentos/${documentoId}/archivo`)
        .set(como(asesora))
        .responseType('blob')
        .expect(200);
      expect(r.headers['content-type']).toContain('application/pdf');
      expect(Buffer.compare(r.body as Buffer, PDF)).toBe(0);
      await api().get(`/documentos/${documentoId}/archivo`).expect(401);
      const e = await api()
        .get(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .expect(200);
      expect(e.body.resumen.cumplidos).toBe(2);
      const lista = await api()
        .get(`/clientes?buscar=${ciCliente}`)
        .set(como(asesora))
        .expect(200);
      expect(lista.body.datos[0].expediente.cumplidos).toBe(2);
    });

    it('el garante tiene su propio expediente (patente opcional)', async () => {
      const r = await api()
        .get(`/garantes/${garanteId}/documentos`)
        .set(como(asesora))
        .expect(200);
      const patente = r.body.requisitos.find(
        (q: { tipo: string }) => q.tipo === 'PATENTE_PUESTO',
      );
      expect(patente.obligatorio).toBe(false);
      await api()
        .post(`/garantes/${garanteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'CARNET')
        .attach('archivo', PDF, { filename: 'carnet-garante.pdf' })
        .expect(201);
      const g = await api()
        .get(`/garantes?buscar=${ciGarante}`)
        .set(como(asesora))
        .expect(200);
      expect(g.body.datos[0].expediente.cumplidos).toBe(1);
    });

    it('elimina un documento (queda en la bitácora)', async () => {
      const temp = await api()
        .post(`/clientes/${clienteId}/documentos`)
        .set(como(asesora))
        .field('tipo', 'OTRO')
        .attach('archivo', PDF, { filename: 'borrar.pdf' })
        .expect(201);
      await api()
        .delete(`/documentos/${temp.body.id}`)
        .set(como(asesora))
        .expect(204);
      await api()
        .get(`/documentos/${temp.body.id}/archivo`)
        .set(como(asesora))
        .expect(404);
      await api()
        .delete(`/documentos/${temp.body.id}`)
        .set(como(asesora))
        .expect(404);
    });
  });

  describe('Préstamo: solicitud, aprobación y desembolso', () => {
    const condiciones = {
      monto: 4000,
      tasaMensual: 0.03,
      frecuencia: 'SEMANAL',
      numeroCuotas: 24,
      sistema: 'FRANCES',
      costoFijoTotal: 1518.24,
    };

    it('el simulador reproduce el Excel de la empresa (cuota 246,00 — total 5.903,98)', async () => {
      const r = await api()
        .post('/prestamos/simular')
        .set(como(asesora))
        .send(condiciones)
        .expect(200);
      expect(r.body.cuotas[0].total).toBe('246.00');
      expect(r.body.totalPagar).toBe('5903.98');
    });

    it('registra la solicitud con número AAAAMMDD-NN-XX', async () => {
      const productos = await api()
        .get('/configuracion/productos')
        .set(como(asesora))
        .expect(200);
      const comerciante = productos.body.find(
        (p: { codigo: string }) => p.codigo === 'CO',
      );
      const r = await api()
        .post('/prestamos')
        .set(como(asesora))
        .send({
          ...condiciones,
          clienteId,
          productoId: comerciante.id,
          evaluacionId,
          garantes: [{ garanteId, relacion: 'Hermano' }],
          destino: 'Compra de mercadería',
        })
        .expect(201);
      prestamoId = r.body.id;
      numeroCredito = r.body.numero;
      expect(numeroCredito.startsWith(`${hoy.replaceAll('-', '')}-`)).toBe(
        true,
      );
      expect(numeroCredito).toMatch(/^\d{8}-\d{2,}-CO$/);
      expect(r.body.estado).toBe('SOLICITADO');
      expect(r.body.advertencias).toEqual([]);
    });

    it('informa el estado documental del cliente y garantes del préstamo', async () => {
      const r = await api()
        .get(`/prestamos/${prestamoId}/expediente`)
        .set(como(asesora))
        .expect(200);
      expect(r.body.completo).toBe(false);
      expect(r.body.cliente.cumplidos).toBe(2);
      expect(r.body.garantes[0]).toMatchObject({ id: garanteId, cumplidos: 1 });
    });

    it('la asesora no puede aprobar; no se desembolsa sin aprobación', async () => {
      await api()
        .post(`/prestamos/${prestamoId}/aprobar`)
        .set(como(asesora))
        .send({})
        .expect(403);
      await api()
        .post(`/prestamos/${prestamoId}/desembolsar`)
        .set(como(admin))
        .send({ fechaDesembolso: desembolso })
        .expect(400);
    });

    it('con el parámetro activo, no aprueba si el expediente está incompleto', async () => {
      const clave = 'exigir_expediente_completo';
      await prisma.parametro.upsert({
        where: { clave },
        update: { valor: 'SI' },
        create: { clave, valor: 'SI' },
      });
      try {
        const r = await api()
          .post(`/prestamos/${prestamoId}/aprobar`)
          .set(como(admin))
          .send({})
          .expect(400);
        expect(r.body.message).toContain('Expediente incompleto');
        expect(r.body.message).toContain('Patente del puesto (cliente)');
      } finally {
        await prisma.parametro.update({
          where: { clave },
          data: { valor: 'NO' },
        });
      }
    });

    it('aprueba y desembolsa: genera 24 cuotas semanales desde la fecha de desembolso', async () => {
      await api()
        .post(`/prestamos/${prestamoId}/aprobar`)
        .set(como(admin))
        .send({})
        .expect(200);
      await api()
        .post(`/prestamos/${prestamoId}/aprobar`)
        .set(como(admin))
        .send({})
        .expect(400); // ya aprobado
      await api()
        .post(`/prestamos/${prestamoId}/desembolsar`)
        .set(como(admin))
        .send({ fechaDesembolso: sumarDias(hoy, 5) })
        .expect(400); // fecha futura
      const r = await api()
        .post(`/prestamos/${prestamoId}/desembolsar`)
        .set(como(admin))
        .send({ fechaDesembolso: desembolso })
        .expect(200);
      expect(r.body.estado).toBe('VIGENTE');
      expect(r.body.cuotas).toHaveLength(24);
      expect(r.body.saldoCapital).toBe('4000');
      expect(r.body.cuotas[0].fechaVencimiento > desembolso).toBe(true);
    });

    it('el estado de cuenta muestra cuotas vencidas con mora', async () => {
      const r = await api()
        .get(`/prestamos/${prestamoId}`)
        .set(como(admin))
        .expect(200);
      expect(r.body.resumen.cuotasVencidas).toBeGreaterThanOrEqual(4);
      expect(Number(r.body.resumen.moraPendiente)).toBeGreaterThan(0);
      // La categoría depende de los días de atraso de la cuota más antigua
      expect(r.body.resumen.categoria).toBe(
        clasificarCartera(r.body.resumen.diasAtrasoMaximo),
      );
    });
  });

  describe('Pagos', () => {
    it('rechaza pagos en cero, negativos o mayores a la deuda', async () => {
      await api()
        .post('/pagos')
        .set(como(admin))
        .send({ prestamoId, monto: 0 })
        .expect(400);
      await api()
        .post('/pagos')
        .set(como(admin))
        .send({ prestamoId, monto: -5 })
        .expect(400);
      await api()
        .post('/pagos')
        .set(como(admin))
        .send({ prestamoId, monto: 999999 })
        .expect(400);
    });

    it('registra un pago: primero la mora y el interés de la cuota más antigua', async () => {
      const sim = await api()
        .post(`/prestamos/${prestamoId}/simular-pago`)
        .set(como(admin))
        .send({ monto: 246 })
        .expect(200);
      expect(sim.body.detalle[0].numero).toBe(1);
      const r = await api()
        .post('/pagos')
        .set(como(admin))
        .send({ prestamoId, monto: 246, metodo: 'EFECTIVO' })
        .expect(201);
      pagoId = r.body.id;
      expect(r.body.numeroRecibo).toMatch(/^R\d{4}-\d{6}$/);
      expect(Number(r.body.aplicadoMora)).toBeGreaterThan(0);
      expect(r.body.detalles[0].cuota.numero).toBe(1);
      expect(Number(r.body.montoTotal)).toBe(246);
    });

    it('dos pagos simultáneos no corrompen el saldo (bloqueo de fila)', async () => {
      const antes = await prisma.prestamo.findUniqueOrThrow({
        where: { id: prestamoId },
      });
      const [a, b] = await Promise.all([
        api().post('/pagos').set(como(admin)).send({ prestamoId, monto: 100 }),
        api().post('/pagos').set(como(admin)).send({ prestamoId, monto: 100 }),
      ]);
      expect([a.status, b.status]).toEqual([201, 201]);
      const despues = await prisma.prestamo.findUniqueOrThrow({
        where: { id: prestamoId },
      });
      const capital =
        Number(a.body.aplicadoCapital) + Number(b.body.aplicadoCapital);
      expect(
        Number(antes.saldoCapital) - Number(despues.saldoCapital),
      ).toBeCloseTo(capital, 2);
    });

    it('solo se anula el último pago, y la anulación revierte el saldo', async () => {
      await api()
        .post(`/pagos/${pagoId}/anular`)
        .set(como(admin))
        .send({ motivo: 'Prueba de anulación' })
        .expect(400);
      const ultimo = await prisma.pago.findFirstOrThrow({
        where: { prestamoId, anulado: false },
        orderBy: { id: 'desc' },
      });
      const antes = await prisma.prestamo.findUniqueOrThrow({
        where: { id: prestamoId },
      });
      const r = await api()
        .post(`/pagos/${ultimo.id}/anular`)
        .set(como(admin))
        .send({ motivo: 'Monto mal digitado' })
        .expect(200);
      expect(r.body.anulado).toBe(true);
      const despues = await prisma.prestamo.findUniqueOrThrow({
        where: { id: prestamoId },
      });
      expect(Number(despues.saldoCapital)).toBeCloseTo(
        Number(antes.saldoCapital) + Number(ultimo.aplicadoCapital),
        2,
      );
    });
  });

  describe('Cobranza y reportes', () => {
    it('el préstamo aparece en la cartera en mora y se registra una gestión', async () => {
      const r = await api()
        .get('/cobranza/cartera-mora')
        .set(como(admin))
        .expect(200);
      const fila = r.body.datos.find(
        (f: { prestamoId: number }) => f.prestamoId === prestamoId,
      );
      expect(fila.cuotasVencidas).toBeGreaterThan(0);
      await api()
        .post('/cobranza/gestiones')
        .set(como(admin))
        .send({ prestamoId, tipo: 'LLAMADA', resultado: 'PROMESA_PAGO' })
        .expect(400); // falta fecha de compromiso
      await api()
        .post('/cobranza/gestiones')
        .set(como(admin))
        .send({
          prestamoId,
          tipo: 'LLAMADA',
          resultado: 'PROMESA_PAGO',
          fechaCompromiso: sumarDias(hoy, 3),
          observaciones: 'Pagará el viernes',
        })
        .expect(201);
    });

    it('panel de indicadores con cartera e índice de mora', async () => {
      const r = await api()
        .get('/reportes/dashboard')
        .set(como(admin))
        .expect(200);
      expect(r.body.prestamosActivos).toBeGreaterThanOrEqual(1);
      expect(Number(r.body.carteraTotal)).toBeGreaterThan(0);
      expect(r.body.serie).toHaveLength(6);
      await api().get('/reportes/dashboard').set(como(asesora)).expect(403);
    });

    it('genera PDF (plan, estado de cuenta, recibo, cartera) y Excel', async () => {
      for (const ruta of [
        `/reportes/prestamos/${prestamoId}/plan-pagos.pdf`,
        `/reportes/prestamos/${prestamoId}/estado-cuenta.pdf`,
        `/reportes/pagos/${pagoId}/recibo.pdf`,
        '/reportes/mora.pdf',
      ]) {
        const r = await api()
          .get(ruta)
          .set(como(admin))
          .responseType('blob')
          .expect(200);
        expect(r.headers['content-type']).toContain('application/pdf');
        expect(Buffer.from(r.body).subarray(0, 4).toString()).toBe('%PDF');
      }
      for (const ruta of [
        '/reportes/cartera.xlsx',
        '/reportes/pagos.xlsx',
        '/reportes/prestamos.xlsx',
      ]) {
        const r = await api()
          .get(ruta)
          .set(como(admin))
          .responseType('blob')
          .expect(200);
        expect(Buffer.from(r.body).subarray(0, 2).toString()).toBe('PK'); // archivo .xlsx (zip)
      }
    });
  });

  describe('Consulta pública del cliente', () => {
    it('muestra el préstamo con CI + fecha de nacimiento + N° de crédito', async () => {
      const r = await api()
        .post('/consulta')
        .send({ ci: ciCliente, fechaNacimiento: '1990-05-15', numeroCredito })
        .expect(200);
      expect(r.body.cliente).toBe('María Quispe Mamani');
      expect(r.body.cuotas).toHaveLength(24);
      expect(r.body).not.toHaveProperty('garantes');
      expect(r.body).not.toHaveProperty('asesor');
    });

    it('responde igual si cualquier dato es incorrecto (no revela cuál)', async () => {
      const a = await api()
        .post('/consulta')
        .send({ ci: ciCliente, fechaNacimiento: '1990-05-16', numeroCredito })
        .expect(404);
      const b = await api()
        .post('/consulta')
        .send({ ci: '1111111', fechaNacimiento: '1990-05-15', numeroCredito })
        .expect(404);
      expect(a.body.message).toBe(b.body.message);
      const fallidas = await prisma.bitacora.count({
        where: { accion: 'CONSULTA_CLIENTE_FALLIDA' },
      });
      expect(fallidas).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Reprogramación y cancelación', () => {
    it('reprograma el saldo en 10 cuotas nuevas', async () => {
      const antes = await api()
        .get(`/prestamos/${prestamoId}`)
        .set(como(admin))
        .expect(200);
      const r = await api()
        .post(`/prestamos/${prestamoId}/reprogramar`)
        .set(como(admin))
        .send({
          numeroCuotas: 10,
          motivo: 'Cliente con dificultades por temporada baja',
        })
        .expect(200);
      expect(r.body.estado).toBe('REPROGRAMADO');
      expect(r.body.numeroReprogramaciones).toBe(1);
      expect(Number(r.body.saldoCapital)).toBe(
        Number(antes.body.resumen.capitalPendiente),
      );
      const nuevas = r.body.cuotas.filter(
        (c: { estado: string }) =>
          c.estado !== 'REPROGRAMADA' && c.estado !== 'PAGADA',
      );
      expect(nuevas.length).toBeGreaterThanOrEqual(10);
      expect(r.body.resumen.cuotasVencidas).toBe(0); // la mora anterior ya no se cobra
    });

    it('paga todo el saldo y el préstamo queda CANCELADO', async () => {
      const p = await api()
        .get(`/prestamos/${prestamoId}`)
        .set(como(admin))
        .expect(200);
      const r = await api()
        .post('/pagos')
        .set(como(admin))
        .send({ prestamoId, monto: Number(p.body.resumen.totalPendiente) })
        .expect(201);
      expect(r.body.prestamo.estado).toBe('CANCELADO');
      expect(Number(r.body.prestamo.saldoCapital)).toBe(0);
      await api()
        .post('/pagos')
        .set(como(admin))
        .send({ prestamoId, monto: 1 })
        .expect(400);
    });

    it('la bitácora registró las operaciones', async () => {
      const r = await api()
        .get('/bitacora?porPagina=200')
        .set(como(admin))
        .expect(200);
      const acciones = new Set(
        r.body.datos.map((b: { accion: string }) => b.accion),
      );
      for (const a of [
        'LOGIN',
        'LOGIN_FALLIDO',
        'CREAR',
        'APROBAR',
        'DESEMBOLSAR',
        'REGISTRAR_PAGO',
        'ANULAR_PAGO',
        'REPROGRAMAR',
        'CONSULTA_CLIENTE',
      ]) {
        expect(acciones.has(a), a).toBe(true);
      }
    });
  });
});
