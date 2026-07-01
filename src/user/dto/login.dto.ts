import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
  @IsNotEmpty({ message: 'Email is Required!' })
  @IsEmail({}, { message: 'Invalid email' })
  email!: string;

  @IsNotEmpty({ message: 'Password is Required!' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password!: string;
}
