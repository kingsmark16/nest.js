import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { User } from 'src/generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterUserDto } from './dto/register-user.dto';
import { UserResponseDto } from './dto/user-response.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async getUserByEmail(email: string): Promise<User | null> {
    if (!email) {
      throw new NotFoundException('Email is required for user validation');
    }
    return this.prisma.user.findUnique({
      where: {
        email,
      },
    });
  }
  private async hashPassword(plaintextPassword: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(plaintextPassword, saltRounds);
  }
  async register(dto: RegisterUserDto): Promise<UserResponseDto> {
    const existingUser = await this.getUserByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
    const hashedPassword = await this.hashPassword(dto.password);
    const newUser = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        name: dto.name,
      },
    });

    return newUser;
  }
}
