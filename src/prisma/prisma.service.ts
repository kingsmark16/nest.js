import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from 'src/generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private readonly config: ConfigService;

  constructor(configService: ConfigService) {
    const connectionString = configService.get<string>('DATABASE_URL');

    if (!connectionString) {
      throw new NotFoundException(
        'DATABASE_URL environment variable is missing inside your .env configuration file!',
      );
    }

    const adapter = new PrismaNeon({ connectionString });

    super({ adapter });
    this.config = configService;
  }

  async onModuleInit() {
    await this.$connect();
  }
}
