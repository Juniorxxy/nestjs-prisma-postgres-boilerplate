import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Configurações Globais
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;

  // Habilita CORS (Essencial para integração com Front-end)
  app.enableCors();

  // 2. Swagger - Configuração da Documentação
  const swaggerConfig = new DocumentBuilder()
    .setTitle('NestJS Template API')
    .setDescription('Base para projetos com NestJS, Prisma e PostgreSQL')
    .setVersion('1.0')
    .addTag('users')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document); // Rota para acessar: http://localhost:3000/api/docs

  // 3. Pipes de Validação (Já configurados corretamente por você)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.enableShutdownHooks();

  app.useGlobalFilters(new AllExceptionsFilter());

  await app.listen(port);

  console.log(`🚀 Server running on: http://localhost:${port}`);
  console.log(`📄 Swagger docs: http://localhost:${port}/api/docs`);
}
bootstrap();
