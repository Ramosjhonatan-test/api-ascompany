import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module.js';

async function crearApp() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.setGlobalPrefix('api');
  // Detrás de un proxy (Nginx, Vercel) para obtener la IP real del cliente en la bitácora.
  // TRUST_PROXY: "true" (Vercel), un número de saltos, o redes ("loopback,uniquelocal").
  const confianza = config.get<string>('TRUST_PROXY', 'loopback');
  app
    .getHttpAdapter()
    .getInstance()
    .set(
      'trust proxy',
      confianza === 'true'
        ? true
        : /^\d+$/.test(confianza)
          ? Number(confianza)
          : confianza,
    );
  app.use(helmet()); // cabeceras de seguridad (OWASP A02)
  // Una o varias direcciones del frontend separadas por coma (Vercel da más de un dominio)
  app.enableCors({
    origin: config
      .get<string>('CORS_ORIGIN', 'http://localhost:5173')
      .split(',')
      .map((o) => o.trim().replace(/\/$/, ''))
      .filter(Boolean),
    credentials: true,
  });
  // Valida los DTO y descarta campos no declarados (OWASP A06)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  if (config.get('NODE_ENV') !== 'production') {
    const doc = new DocumentBuilder()
      .setTitle('ASCOMPANY S.R.L. — API de control financiero')
      .setDescription('Préstamos, cuotas, pagos y cobranzas')
      .setVersion('0.1.0')
      .addBearerAuth()
      .build();
    SwaggerModule.setup('api/docs', app, () =>
      SwaggerModule.createDocument(app, doc),
    );
  }
  return { app, puerto: config.get<number>('PORT', 3000) };
}

const { app, puerto } = await crearApp();

if (process.env.VERCEL) {
  // En Vercel no se llama a listen(): su cargador lo reemplaza por uno que nunca
  // termina. Se inicializa la app (módulos y conexión a la base) y se entrega el
  // manejador HTTP de Express como exportación por defecto.
  await app.init();
} else {
  app.enableShutdownHooks();
  await app.listen(puerto);
}

export default app.getHttpAdapter().getInstance();
