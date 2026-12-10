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
    app
        .getHttpAdapter()
        .getInstance()
        .set('trust proxy', config.get('TRUST_PROXY', 'loopback'));
    app.use(helmet());
    app.enableCors({
        origin: config.get('CORS_ORIGIN', 'http://localhost:5173'),
        credentials: true,
    });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    if (config.get('NODE_ENV') !== 'production') {
        const doc = new DocumentBuilder()
            .setTitle('ASCOMPANY S.R.L. — API de control financiero')
            .setDescription('Préstamos, cuotas, pagos y cobranzas')
            .setVersion('0.1.0')
            .addBearerAuth()
            .build();
        SwaggerModule.setup('api/docs', app, () => SwaggerModule.createDocument(app, doc));
    }
    app.enableShutdownHooks();
    await app.listen(config.get('PORT', 3000));
}
await bootstrap();
//# sourceMappingURL=main.js.map