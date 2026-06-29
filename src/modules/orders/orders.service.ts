import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    protected readonly orderRepository: Repository<Order>,

    @InjectRepository(OrderItem)
    protected readonly orderItemRepository: Repository<OrderItem>,
  ) {}
}