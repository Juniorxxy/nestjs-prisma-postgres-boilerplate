import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Geral')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Mensagem de boas-vindas' })
  getHello() {
    return {
      message: 'NestJS Template API is running! 🚀',
      docs: '/api/docs',
      status: 'stable',
    };
  }

  @Get('/health')
  @ApiOperation({ summary: 'Verificar integridade do sistema' })
  getHealth() {
    return this.appService.getHealth();
  }
}
