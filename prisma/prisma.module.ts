import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service'; // ./ é a própria pasta prisma

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}