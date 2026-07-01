import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class LoginUserDto {
  @IsNotEmpty({ message: 'Email is Required!' })
  @IsEmail({}, { message: 'Invalid email' })
  email!: string;

  @IsNotEmpty({ message: 'Password is Required!' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password!: string;

  @IsOptional()
  @IsString({ message: 'Name must be a string' })
  name?: string | null;
}
