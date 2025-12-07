import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'admin@email.com',
    description: 'O e-mail cadastrado',
  })
  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'Senha@123', description: 'A senha do usuário' })
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
