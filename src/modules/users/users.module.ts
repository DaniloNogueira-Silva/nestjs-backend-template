import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserSchema } from './infrastructure/persistence/user.schema';
import { UsersTypeOrmRepository } from './infrastructure/persistence/users.typeorm.repository';
import { UsersController } from './presentation/controllers/users.controller';
import { UsersService } from './application/services/users.service';
import { IUsersRepository } from './application/repositories/users.repository';

@Module({
  imports: [TypeOrmModule.forFeature([UserSchema])],
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: IUsersRepository,
      useClass: UsersTypeOrmRepository,
    },
  ],
  exports: [UsersService, IUsersRepository],
})
export class UsersModule {}
