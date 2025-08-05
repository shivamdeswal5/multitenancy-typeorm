import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto';
import { UserRepository } from '../../../infrastructure/repository/user/user.repository';
import { User } from '../../../domain/user/user.entity';
import { Transactional } from 'typeorm-transactional';

@Injectable()
export class CreateUserHandler {
  constructor(private readonly userRepository: UserRepository) {}

  @Transactional()
  async handler(dto: CreateUserDto): Promise<User> {
    const user =  this.userRepository.create(dto);   
    return user; 
  }
} 
 