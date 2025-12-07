import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Delete,
  UseGuards,
  HttpStatus,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UserParamsDto } from './dtos/user-params.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Usuários') // Nome amigável no menu lateral
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({
    summary: 'Cadastrar novo usuário',
    description: 'Cria um usuário no banco de dados. Rota pública.',
  })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos enviados.' })
  create(@Body() body: CreateUserDto) {
    return this.userService.create(body);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get()
  @ApiOperation({
    summary: 'Listar todos',
    description:
      'Retorna uma lista de usuários cadastrados. Requer autenticação.',
  })
  @ApiResponse({ status: 200, description: 'Lista retornada com sucesso.' })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente.' })
  findAll() {
    return this.userService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get(':id')
  @ApiOperation({
    summary: 'Obter um usuário',
    description: 'Busca detalhes de um usuário específico pelo ID.',
  })
  @ApiResponse({ status: 200, description: 'Usuário encontrado.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  @ApiParam({ name: 'id', description: 'ID numérico do usuário', example: '1' })
  findOne(@Param() params: UserParamsDto) {
    return this.userService.findOne(Number(params.id));
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Delete(':id')
  @ApiOperation({
    summary: 'Excluir usuário',
    description: 'Remove permanentemente um usuário do sistema.',
  })
  @ApiResponse({ status: 200, description: 'Usuário removido.' })
  @ApiResponse({
    status: 403,
    description: 'Você não tem permissão para esta ação.',
  })
  @ApiParam({ name: 'id', description: 'ID numérico do usuário', example: '1' })
  remove(@Param() params: UserParamsDto) {
    return this.userService.remove(Number(params.id));
  }
}
