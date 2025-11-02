import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

import { UsersService } from '../../users/application/services/users.service';
import { IUsersRepository } from '../../users/application/repositories/users.repository';
import { User } from '../../users/domain/user.entity';
import { CreateUserDto } from '../presentation/dtos/create-user.dto';
import { LoginDto } from '../presentation/dtos/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly usersRepository: IUsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Registra um novo usuário.
   * Delega a criação (incluindo hashing de senha) para o UsersService.
   */
  async signUp(createUserDto: CreateUserDto) {
    const user = await this.usersService.create(createUserDto);

    const { password, ...result } = user;
    return result;
  }

  /**
   * Valida as credenciais do usuário.
   * Este método é usado pela LocalStrategy do Passport.
   */
  async validateUser(
    email: string,
    pass: string,
  ): Promise<Omit<User, 'password'> | null> {
    const user = await this.usersRepository.findByEmail(email);

    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  /**
   * Realiza o login do usuário.
   * Valida as credenciais e retorna um token JWT se forem válidas.
   */
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = {
      email: user.email,
      sub: user.id,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }
}
