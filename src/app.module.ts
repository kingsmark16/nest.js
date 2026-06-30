import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { UserService } from './user/user.service';
import { UserModule } from './user/user.module';
import { PostController } from './post/post.controller';
import { PostModule } from './post/post.module';
import { PostService } from './post/post.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [UserModule, PostModule, ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController, PostController],
  providers: [AppService, PrismaService, UserService, PostService],
})
export class AppModule {}
