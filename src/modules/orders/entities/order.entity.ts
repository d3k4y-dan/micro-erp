import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../../common/entities/base.entity';
import { OrderStatus } from '../../../common/enums/order-status.enum';
import { NumericTransformer } from '../../../common/transformers/numeric.transformer';
import { User } from '../../users/entities/user.entity';
import { OrderItem } from './order-item.entity';

@Entity('orders')
@Index('IDX_ORDER_STATUS', ['status'])
@Index('IDX_ORDER_USER', ['userId'])
@Index('IDX_ORDER_CREATED_AT', ['createdAt'])
export class Order extends BaseEntity {
  @Column({
    name: 'customer_name',
    type: 'varchar',
    length: 150,
  })
  customerName: string;

  @Column({
    name: 'customer_phone',
    type: 'varchar',
    length: 30,
  })
  customerPhone: string;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @Column({
    name: 'total_amount',
    type: 'numeric',
    precision: 12,
    scale: 2,
    transformer: new NumericTransformer(),
  })
  totalAmount: number;

  @Column({
    name: 'user_id',
    type: 'uuid',
  })
  userId: string;

  @ManyToOne(() => User, (user) => user.orders, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name: 'user_id',
  })
  user: User;

  @OneToMany(() => OrderItem, (item) => item.order, {
    cascade: ['insert'],
  })
  items: OrderItem[];
}