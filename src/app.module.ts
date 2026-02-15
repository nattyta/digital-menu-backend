  // src/app.module.ts
  import { Module } from '@nestjs/common';
  import { TypeOrmModule } from '@nestjs/typeorm';
  import { ConfigModule } from '@nestjs/config';

  import { AppController } from './app.controller';
  import { AppService } from './app.service';
  import { AuthModule } from './auth/auth.module';
  import { UsersModule } from './users/users.module';
  import { MenuModule } from './menu/menu.module';
  import { OrdersModule } from './orders/orders.module';

  import { User } from './users/entities/user.entity';
  import { MenuItem } from './menu/entities/menu-item.entity';
  import { Order } from './orders/entities/order.entity';
  import { OrderItem } from './orders/entities/order-item.entity';



  @Module({
    imports: [
      ConfigModule.forRoot(),
      TypeOrmModule.forRoot({
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '12344321',
        database: 'digital_menu',
        entities: [User, MenuItem, Order, OrderItem],
        synchronize: true,
      }),
      UsersModule,
      AuthModule,
      MenuModule,
      OrdersModule,
    ],
    controllers: [AppController],
    providers: [AppService],
  })
  export class AppModule {}
