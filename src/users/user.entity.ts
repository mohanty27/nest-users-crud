import { IsOptional } from 'class-validator';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 150, unique: true })
  email: string;

  @Column({ nullable: true, length: 20 })
  phone?: string;

  @CreateDateColumn()
  @IsOptional()
  createdAt: Date;

  @UpdateDateColumn()
  @IsOptional()
  updatedAt: Date;
}
