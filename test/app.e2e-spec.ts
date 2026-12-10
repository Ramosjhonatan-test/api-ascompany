import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Salud (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('GET /salud responde ok con la base de datos', () => {
    return request(app.getHttpServer())
      .get('/salud')
      .expect(200)
      .expect((res) => {
        expect(res.body.estado).toBe('ok');
        expect(res.body.baseDatos).toBe('ok');
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
