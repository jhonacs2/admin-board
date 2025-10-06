import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Product } from '../products/product.entity';
import { Order, OrderStatus } from '../orders/order.entity';
import { OrderItem } from '../orders/order-item.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
  ) {}

  async getStats() {
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalSales,
      ordersByStatus,
      topProducts,
      salesByMonth,
      newUsersByMonth,
    ] = await Promise.all([
      this.getTotalUsers(),
      this.getTotalProducts(),
      this.getTotalOrders(),
      this.getTotalSales(),
      this.getOrdersByStatus(),
      this.getTopProducts(),
      this.getSalesByMonth(),
      this.getNewUsersByMonth(),
    ]);

    return {
      totalUsers,
      totalProducts,
      totalOrders,
      totalSales,
      ordersByStatus,
      topProducts,
      salesByMonth,
      newUsersByMonth,
    };
  }

  private async getTotalUsers(): Promise<number> {
    return this.usersRepository.count();
  }

  private async getTotalProducts(): Promise<number> {
    return this.productsRepository.count();
  }

  private async getTotalOrders(): Promise<number> {
    return this.ordersRepository.count();
  }

  private async getTotalSales(): Promise<number> {
    const result = await this.ordersRepository
      .createQueryBuilder('order')
      .select('SUM(order.total)', 'total')
      .where('order.status = :status', { status: OrderStatus.COMPLETED })
      .getRawOne();

    return Number(result.total) || 0;
  }

  private async getOrdersByStatus() {
    const result = await this.ordersRepository
      .createQueryBuilder('order')
      .select('order.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('order.status')
      .getRawMany();

    return result.map((item) => ({
      status: item.status,
      count: Number(item.count),
    }));
  }

  private async getTopProducts() {
    const result = await this.orderItemsRepository
      .createQueryBuilder('item')
      .leftJoinAndSelect('item.product', 'product')
      .select('product.id', 'id')
      .addSelect('product.name', 'name')
      .addSelect('SUM(item.quantity)', 'totalSold')
      .addSelect('SUM(item.subtotal)', 'totalRevenue')
      .groupBy('product.id')
      .addGroupBy('product.name')
      .orderBy('SUM(item.quantity)', 'DESC')
      .limit(10)
      .getRawMany();

    return result.map((item) => ({
      id: item.id,
      name: item.name,
      totalSold: Number(item.totalSold),
      totalRevenue: Number(item.totalRevenue),
    }));
  }

  private async getSalesByMonth() {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const result = await this.ordersRepository
      .createQueryBuilder('order')
      .select("TO_CHAR(order.createdAt, 'YYYY-MM')", 'month')
      .addSelect('SUM(order.total)', 'total')
      .addSelect('COUNT(*)', 'orderCount')
      .where('order.createdAt >= :date', { date: sixMonthsAgo })
      .andWhere('order.status = :status', { status: OrderStatus.COMPLETED })
      .groupBy("TO_CHAR(order.createdAt, 'YYYY-MM')")
      .orderBy("TO_CHAR(order.createdAt, 'YYYY-MM')", 'ASC')
      .getRawMany();

    return result.map((item) => ({
      month: item.month,
      total: Number(item.total),
      orderCount: Number(item.orderCount),
    }));
  }

  private async getNewUsersByMonth() {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const result = await this.usersRepository
      .createQueryBuilder('user')
      .select("TO_CHAR(user.createdAt, 'YYYY-MM')", 'month')
      .addSelect('COUNT(*)', 'count')
      .where('user.createdAt >= :date', { date: sixMonthsAgo })
      .groupBy("TO_CHAR(user.createdAt, 'YYYY-MM')")
      .orderBy("TO_CHAR(user.createdAt, 'YYYY-MM')", 'ASC')
      .getRawMany();

    return result.map((item) => ({
      month: item.month,
      count: Number(item.count),
    }));
  }
}
