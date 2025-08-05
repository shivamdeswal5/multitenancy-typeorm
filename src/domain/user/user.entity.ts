import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users',{ schema: 'transaction' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  first_name: string;

  @Column()
  last_name: string;

  @Column({ unique: true })
  email: string;
}
