import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module.js';

async function bootstrap() {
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
  app.enableCors({
    origin: config.get<string>('CORS_ORIGIN', 'http://localhost:5173'),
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

  app.enableShutdownHooks();
  await app.listen(config.get<number>('PORT', 3000));
}
await bootstrap();
