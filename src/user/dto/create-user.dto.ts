import { IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Email is Required!' })
  @IsEmail({}, { message: 'Invalid email' })
  email!: string;

  @IsOptional()
  name!: string;
}
