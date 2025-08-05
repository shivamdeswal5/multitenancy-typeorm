import { Module } from '@nestjs/common';
import { UserTypeOrmModule } from '../../infrastructure/database/typeorm.module';
import { CreateUserModule } from './create-user/create-user.module';

@Module({
  imports: [UserTypeOrmModule, CreateUserModule],
})
export class UserModule {}
