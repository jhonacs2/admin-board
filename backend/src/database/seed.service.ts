import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { Product } from '../products/product.entity';
import { Order, OrderStatus } from '../orders/order.entity';
import { OrderItem } from '../orders/order-item.entity';
import { UserRole } from '../common/decorators/roles.decorator';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
  ) {}

  async seed() {
    this.logger.log('Starting database seeding...');

    // Create users
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const userPassword = await bcrypt.hash('User123!', 10);

    const admin = await this.usersRepository.save({
      email: 'admin@admin.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
    });

    const user1 = await this.usersRepository.save({
      email: 'user1@example.com',
      password: userPassword,
      firstName: 'John',
      lastName: 'Doe',
      role: UserRole.USER,
    });

    const user2 = await this.usersRepository.save({
      email: 'user2@example.com',
      password: userPassword,
      firstName: 'Jane',
      lastName: 'Smith',
      role: UserRole.USER,
    });

    this.logger.log('Users created');

    // Create categories
    const electronics = await this.categoriesRepository.save({
      name: 'Electronics',
      description: 'Electronic devices and accessories',
    });

    const clothing = await this.categoriesRepository.save({
      name: 'Clothing',
      description: 'Fashion and apparel',
    });

    const books = await this.categoriesRepository.save({
      name: 'Books',
      description: 'Books and magazines',
    });

    this.logger.log('Categories created');

    // Create products
    const products = await this.productsRepository.save([
      {
        name: 'Laptop Dell XPS 15',
        description: 'High-performance laptop with 16GB RAM',
        price: 1299.99,
        stock: 50,
        isActive: true,
        categoryId: electronics.id,
      },
      {
        name: 'iPhone 15 Pro',
        description: 'Latest iPhone model with advanced features',
        price: 999.99,
        stock: 100,
        isActive: true,
        categoryId: electronics.id,
      },
      {
        name: 'Wireless Headphones',
        description: 'Noise-cancelling wireless headphones',
        price: 199.99,
        stock: 200,
        isActive: true,
        categoryId: electronics.id,
      },
      {
        name: 'Men\'s T-Shirt',
        description: 'Comfortable cotton t-shirt',
        price: 29.99,
        stock: 500,
        isActive: true,
        categoryId: clothing.id,
      },
      {
        name: 'Women\'s Jeans',
        description: 'Stylish denim jeans',
        price: 79.99,
        stock: 300,
        isActive: true,
        categoryId: clothing.id,
      },
      {
        name: 'Programming Book',
        description: 'Learn JavaScript in 30 days',
        price: 39.99,
        stock: 150,
        isActive: true,
        categoryId: books.id,
      },
    ]);

    this.logger.log('Products created');

    // Create orders
    const order1Items = [
      this.orderItemsRepository.create({
        productId: products[0].id,
        quantity: 1,
        price: products[0].price,
        subtotal: products[0].price * 1,
      }),
      this.orderItemsRepository.create({
        productId: products[2].id,
        quantity: 2,
        price: products[2].price,
        subtotal: products[2].price * 2,
      }),
    ];

    await this.ordersRepository.save({
      userId: user1.id,
      status: OrderStatus.COMPLETED,
      total: order1Items.reduce((sum, item) => sum + Number(item.subtotal), 0),
      items: order1Items,
    });

    const order2Items = [
      this.orderItemsRepository.create({
        productId: products[1].id,
        quantity: 1,
        price: products[1].price,
        subtotal: products[1].price * 1,
      }),
    ];

    await this.ordersRepository.save({
      userId: user2.id,
      status: OrderStatus.PENDING,
      total: order2Items.reduce((sum, item) => sum + Number(item.subtotal), 0),
      items: order2Items,
    });

    const order3Items = [
      this.orderItemsRepository.create({
        productId: products[3].id,
        quantity: 3,
        price: products[3].price,
        subtotal: products[3].price * 3,
      }),
      this.orderItemsRepository.create({
        productId: products[4].id,
        quantity: 1,
        price: products[4].price,
        subtotal: products[4].price * 1,
      }),
    ];

    await this.ordersRepository.save({
      userId: user1.id,
      status: OrderStatus.PROCESSING,
      total: order3Items.reduce((sum, item) => sum + Number(item.subtotal), 0),
      items: order3Items,
    });

    this.logger.log('Orders created');
    this.logger.log('Database seeding completed successfully!');
    this.logger.log('Admin credentials: admin@admin.com / Admin123!');
  }
}
