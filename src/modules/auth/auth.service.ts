import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service'; // Supondo que você criou o UserService
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  // 1. Valida se o usuário existe e se a senha bate
  async validateUser(email: string, pass: string): Promise<any> {
    // Forçamos o tipo aqui para o TS entender que a senha existe no retorno do Prisma
    const user = (await this.userService.findByEmail(email)) as any;

    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  // 2. Gera o token JWT após o login bem-sucedido
  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: user, // Retorna dados básicos do usuário para o front-end
    };
  }
}
