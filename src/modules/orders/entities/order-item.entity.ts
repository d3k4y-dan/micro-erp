import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
} from 'typeorm';

import { BaseEntity } from '../../../common/entities/base.entity';
import { NumericTransformer } from '../../../common/transformers/numeric.transformer';
import { Product } from '../../products/entities/product.entity';
import { Order } from './order.entity';

@Entity('order_items')
@Index('IDX_ORDER_ITEM_ORDER', ['orderId'])
@Index('IDX_ORDER_ITEM_PRODUCT', ['productId'])
export class OrderItem extends BaseEntity {
  @Column({
    name: 'order_id',
    type: 'uuid',
  })
  orderId: string;

  @Column({
    name: 'product_id',
    type: 'uuid',
  })
  productId: string;

  @Column({
    type: 'integer',
  })
  quantity: number;

  @Column({
    name: 'unit_price_at_purchase',
    type: 'numeric',
    precision: 12,
    scale: 2,
    transformer: new NumericTransformer(),
  })
  unitPriceAtPurchase: number;

  @ManyToOne(() => Order, (order) => order.items, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({
    name: 'order_id',
  })
  order: Order;

  @ManyToOne(() => Product, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({
    name: 'product_id',
  })
  product: Product;
}