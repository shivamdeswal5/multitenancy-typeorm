import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../../domain/user/user.entity';
import { UserRepository } from '../../../infrastructure/repository/user/user.repository';
import { CreateUserHandler } from './create-user.handler';
import { CreateUserController } from './create-user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [CreateUserController],
  providers: [UserRepository, CreateUserHandler],
})
export class CreateUserModule {}
