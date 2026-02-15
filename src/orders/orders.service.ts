import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { MenuItem } from '../menu/entities/menu-item.entity';

@Injectable()
export class OrdersService {
  constructor(
    private dataSource: DataSource,

    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
  ) {}

  async createOrder(dto: CreateOrderDto) {
    if (!dto.items.length) {
      throw new BadRequestException('Order must contain items');
    }

    return this.dataSource.transaction(async (manager) => {
      let total = 0;
      const orderItems: OrderItem[] = [];

      for (const item of dto.items) {
        const menuItem = await manager.findOne(MenuItem, {
          where: { id: item.menuItemId },
        });

        if (!menuItem) {
          throw new NotFoundException(
            `Menu item ${item.menuItemId} not found`,
          );
        }

        const orderItem = manager.create(OrderItem, {
          menuItemId: menuItem.id,
          quantity: item.quantity,
          priceAtOrderTime: menuItem.price,
          nameAtOrderTime: menuItem.name,
        });

        total += Number(menuItem.price) * item.quantity;
        orderItems.push(orderItem);
      }

      const order = manager.create(Order, {
        customerName: dto.customerName,
        tableNumber: dto.tableNumber,
        phone: dto.phone,
        totalPrice: total,
        items: orderItems,
      });

      return manager.save(order);
    });
  }

  async findAll() {
    return this.orderRepo.find({
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
  }

  async updateStatus(id: number, status: string) {
    const allowedStatuses = ['PENDING', 'PREPARING', 'COMPLETED', 'CANCELLED'];

    if (!allowedStatuses.includes(status)) {
      throw new BadRequestException('Invalid status');
    }

    const order = await this.orderRepo.findOne({ where: { id } });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = status;

    return this.orderRepo.save(order);
  }
}
