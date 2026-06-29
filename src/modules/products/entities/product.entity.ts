import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
} from 'typeorm';

import { BaseEntity } from '../../../common/entities/base.entity';
import { NumericTransformer } from '../../../common/transformers/numeric.transformer';
import { User } from '../../users/entities/user.entity';
import { OrderItem } from 'src/modules/orders/entities/order-item.entity';

@Entity('products')
@Index('IDX_PRODUCT_SKU', ['sku'])
@Index('UQ_USER_SKU', ['userId', 'sku'], { unique: true })
export class Product extends BaseEntity {
    @Column({
        type: 'varchar',
        length: 150,
    })
    name: string;

    @Column({
        type: 'varchar',
        length: 100,
    })
    sku: string;

    @Column({
        type: 'text',
        nullable: true,
    })
    description?: string;

    @Column({
        name: 'current_stock',
        type: 'integer',
        default: 0,
    })
    currentStock: number;

    @Column({
        name: 'unit_price',
        type: 'numeric',
        precision: 12,
        scale: 2,
        transformer: new NumericTransformer(),
    })
    unitPrice: number;

    @Column({
        name: 'user_id',
        type: 'uuid',
    })
    userId: string;

    @ManyToOne(() => User, (user) => user.products, {
        nullable: false,
        onDelete: 'CASCADE',
    })
    @JoinColumn({
        name: 'user_id',
    })
    user: User;

    @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
    orderItems: OrderItem[];
}
