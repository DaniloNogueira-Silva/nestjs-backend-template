import { ConflictException, Injectable } from '@nestjs/common';
import { IUsersRepository } from '../repositories/users.repository';
import { CreateUserDto } from 'src/modules/auth/presentation/dtos/create-user.dto';
import { User } from '../../domain/user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: IUsersRepository) {}

  async findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { email, password } = createUserDto;

    const existingUser = await this.usersRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('O e-mail informado já está em uso.');
    }

    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, salt);

    const user = new User();
    user.email = email;
    user.password = passwordHash;

    await this.usersRepository.save(user);

    return user;
  }
}
