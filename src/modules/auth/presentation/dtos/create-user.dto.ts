import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'O e-mail do usuário.',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'A senha do usuário (mínimo de 8 caracteres).',
    example: 'S3cureP@ss!',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;
}
