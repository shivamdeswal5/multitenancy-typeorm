import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../../domain/user/user.entity';
import { UserRepository } from '../../../infrastructure/repository/user/user.repository';
import { CreatePostHandler } from './create-post.handler';
import { CreatePostController } from './create-post.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [CreatePostController],
  providers: [UserRepository, CreatePostHandler],
})
export class CreateUserModule {}
