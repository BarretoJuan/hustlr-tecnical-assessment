import {
  IsDecimal,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { ApparelType } from '../../commons/apparel.type';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt?: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt?: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamp',
    nullable: true,
  })
  deletedAt?: Date;

  @Length(2, 60)
  @IsNotEmpty()
  @IsString()
  @Column({ name: 'name', type: 'varchar', length: 60 })
  name: string;

  @Max(9999)
  @Min(1)
  @IsDecimal({ decimal_digits: '2' })
  @IsNumber()
  @IsNotEmpty()
  @Column({ name: 'price', type: 'numeric', precision: 2 })
  price: number;

  @Length(10, 200)
  @IsString()
  @IsNotEmpty()
  @Column({ name: 'description', type: 'text' })
  description: string;

  @IsNotEmpty()
  @IsString()
  @Column({ name: 'apparel', type: 'enum', enum: ApparelType })
  apparel: ApparelType;
}
