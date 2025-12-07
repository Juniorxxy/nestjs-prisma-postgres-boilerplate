import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from '../prisma/prisma.service'; // Ajuste o caminho conforme sua estrutura

describe('AppController (e2e)', () => {
  let app: INestApplication;

  // Criamos um "Fake" Prisma que não faz nada
  const mockPrismaService = {
    $connect: jest.fn(),
    $disconnect: jest.fn(),
    // Adicione aqui outros métodos se o controller usar o prisma diretamente
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService) // Mandamos o Nest ignorar o Prisma real
      .useValue(mockPrismaService)    // E usar o nosso "fake"
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect((res) => {
        // Em vez de comparar o objeto inteiro, validamos se as chaves existem
        expect(res.body.status).toBe('ok');
        expect(res.body).toHaveProperty('timestamp');
      });
  });

  afterAll(async () => {
    await app.close();
  });
});