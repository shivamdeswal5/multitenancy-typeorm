import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto';
import { CreateUserHandler } from './create-user.handler';
import { User } from '../../../domain/user/user.entity';

@Controller('users')
export class CreateUserController {
  constructor(private readonly handler: CreateUserHandler) {}

  @Post()
  async create(@Body() dto: CreateUserDto): Promise<User> {
    return this.handler.handler(dto);
  }
}
 